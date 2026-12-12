      },
      handler: async (args) => {
        const apiKey = process.env.HANZO_API_KEY || process.env.API_KEY || process.env.OPENAI_API_KEY;
        const baseUrl = (process.env.API_URL || "https://api.hanzo.ai") + "/v1";
        async function llm(prompt, opts = {}) {
          if (!apiKey) throw new Error("HANZO_API_KEY required");
          const msgs = [];
          if (opts.system) msgs.push({ role: "system", content: opts.system });
          msgs.push({ role: "user", content: prompt });
          const body = { model: opts.model || args.model || "auto", messages: msgs, max_tokens: opts.maxTokens || args.maxTokens || 1e3 };
          if (opts.temperature !== void 0 || args.temperature !== void 0) body.temperature = opts.temperature ?? args.temperature;
          const r = await fetch(`${baseUrl}/chat/completions`, { method: "POST", headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` }, body: JSON.stringify(body) });
          if (!r.ok) throw new Error(`HTTP ${r.status}`);
