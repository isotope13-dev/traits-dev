      if (!response.access_token) {
        throw new Error("Mint response missing access_token");
      }
      console.log(response.access_token);
      return;
    }
    case "sync": {
      const claudeOnly = getBooleanFlag(flags, ["claude"]) ?? false;
      const codexOnly = getBooleanFlag(flags, ["codex"]) ?? false;
      const dryRun = getBooleanFlag(flags, ["dry-run"]) ?? false;
      const orgIdFlag = getStringFlag(flags, ["org"]);
      const projectIdFlag = getStringFlag(flags, ["project"]);
      let scope;
      if (projectIdFlag) {
        scope = { type: "project", projectId: projectIdFlag };
      } else if (orgIdFlag) {
        scope = { type: "org", orgId: orgIdFlag };
      } else {
        const meResponse = await requestRaw(context2, "/auth/me", { allowError: true });
        if (!meResponse.ok) {
          throw new Error('Not authenticated. Run "eve auth login" first.');
        }
        const meData = meResponse.data;
        if (!meData.user_id) {
          throw new Error("Could not determine user ID. Try specifying --org or --project instead.");
        }
        scope = { type: "user", userId: meData.user_id };
      }
      const extractClaude = !codexOnly;
      const extractCodex = !claudeOnly;
      const extractedTokens = {};
      const platform2 = process.platform;
      const warnings = [];
      if (extractClaude) {
        if (platform2 === "darwin") {
          for (const service of ["Claude Code-credentials", "anthropic.claude"]) {
            try {
              const output = (0, import_node_child_process6.execSync)(
                `security find-generic-password -s "${service}" -w`,
                { encoding: "utf8" }
              ).trim();
              if (output) {
                let token = output;
                try {
                  const parsed = JSON.parse(output);
                  const claudeOauth = parsed.claudeAiOauth;
                  const accessToken = claudeOauth?.accessToken;
                  if (typeof accessToken === "string" && accessToken.length > 0) {
                    token = accessToken;
                  } else if (typeof parsed.accessToken === "string") {
                    token = parsed.accessToken;
                  }
                } catch {
                }
                extractedTokens.CLAUDE_CODE_OAUTH_TOKEN = token;
                break;
              }
            } catch {
            }
          }
        }
        if (!extractedTokens.CLAUDE_CODE_OAUTH_TOKEN) {
          const credentialPaths = [
            `${(0, import_node_os4.homedir)()}/.claude/.credentials.json`,
            `${(0, import_node_os4.homedir)()}/.claude/credentials.json`,
            `${(0, import_node_os4.homedir)()}/.config/claude/credentials.json`
          ];
          for (const credPath of credentialPaths) {
            if ((0, import_node_fs9.existsSync)(credPath)) {
              try {
                const content = (0, import_node_fs9.readFileSync)(credPath, "utf8");
                const creds = JSON.parse(content);
                const claudeOauth = creds.claudeAiOauth;
                if (claudeOauth?.accessToken) {
                  extractedTokens.CLAUDE_CODE_OAUTH_TOKEN = claudeOauth.accessToken;
                  break;
                }
                if (creds.oauth_token || creds.access_token) {
                  extractedTokens.CLAUDE_CODE_OAUTH_TOKEN = creds.oauth_token || creds.access_token;
                  break;
                }
              } catch {
              }
            }
          }
        }
      }
      if (extractCodex) {
        if (platform2 === "darwin") {
          for (const service of ["openai.codex", "Code-credentials"]) {
            try {
              const output = (0, import_node_child_process6.execSync)(
                `security find-generic-password -s "${service}" -w`,
                { encoding: "utf8" }
              ).trim();
              if (output) {
                let token = output;
                try {
                  const parsed = JSON.parse(output);
                  const tokens = parsed.tokens;
                  const accessToken = tokens?.access_token ?? parsed.access_token ?? parsed.accessToken;
                  if (typeof accessToken === "string" && accessToken.length > 0) {
                    token = accessToken;
                  }
                } catch {
                }
                extractedTokens.CODEX_OAUTH_ACCESS_TOKEN = token;
                break;
              }
            } catch {
            }
          }
        }
        const codexValidation = await resolveCodexAuthForSync({
          validateRefresh: true,
          persistRefresh: true
        });
        if (codexValidation.usable) {
          if (codexValidation.authJsonB64) {
            extractedTokens.CODEX_AUTH_JSON_B64 = codexValidation.authJsonB64;
          }
          if (codexValidation.accessToken) {
            extractedTokens.CODEX_OAUTH_ACCESS_TOKEN = codexValidation.accessToken;
          }
          if (codexValidation.apiKey) {
            extractedTokens.OPENAI_API_KEY = codexValidation.apiKey;
          }
          if (codexValidation.refreshed) {
            warnings.push(`Codex auth.json refreshed locally during validation: ${codexValidation.candidate?.sourcePath.replace((0, import_node_os4.homedir)(), "~") ?? "auth.json"}`);
          }
        } else if (codexValidation.found) {
          throw new Error(formatCodexAuthValidationError(codexValidation));
        }
      }
      if (Object.keys(extractedTokens).length === 0) {
        outputJson(
          { extracted: 0, tokens: [] },
          json,
          "No tokens found on host machine"
        );
        return;
      }
      const claudeToken = extractedTokens.CLAUDE_CODE_OAUTH_TOKEN;
      if (claudeToken && !claudeToken.startsWith("sk-ant-oat01-")) {
        warnings.push("Found short-lived Claude OAuth token (expires in ~15h). For reliable agent execution, generate a long-lived token: claude setup-token\nThen re-run: eve auth sync");
        if (!json) {
          process.stderr.write(`\u26A0  Found short-lived Claude OAuth token (expires in ~15h).
   For reliable agent execution, generate a long-lived token: claude setup-token
   Then re-run: eve auth sync

`);
        }
      }
      const targetLabel = scope.type === "user" ? "user" : scope.type === "org" ? `org ${scope.orgId}` : `project ${scope.projectId}`;
      if (dryRun) {
        const tokenList = Object.keys(extractedTokens).map((key) => ({
          name: key,
          value: `${extractedTokens[key].substring(0, 10)}...`
        }));
        outputJson(
          { dry_run: true, would_set: tokenList, target: targetLabel, scope, warnings },
          json,
          `Would set ${tokenList.length} token(s) on ${targetLabel}:
${tokenList.map((t) => `  - ${t.name}`).join("\n")}`
        );
        return;
      }
      const endpoint = scope.type === "user" ? `/users/${scope.userId}/secrets` : scope.type === "org" ? `/orgs/${scope.orgId}/secrets` : `/projects/${scope.projectId}/secrets`;
      const results = [];
      for (const [name, value] of Object.entries(extractedTokens)) {
        try {
          await requestJson(context2, endpoint, {
            method: "POST",
            body: {
              key: name,
              value
            }
          });
          results.push({ name, success: true });
        } catch (error) {
          results.push({
