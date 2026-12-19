import {existsSync, readFileSync} from "fs";
import {homedir} from "os";
import {join} from "path";
const api = process.env.ZENUXS_CODE_API_URL?.trim() || "https://aiapi.zenuxs.in";
function readLegacyClineProviders() {
  const home = homedir();
  const dir = join(home, ".cline", "data");
  const secretsPath = join(dir, "secrets.json");
  if (!existsSync(secretsPath)) return {providers: {}};
  const secrets = JSON.parse(readFileSync(secretsPath, "utf8"));
  const providers = {};
  if (secrets.openAiApiKey) {
    providers.openai = {settings: {provider: "openai", apiKey: secrets.openAiApiKey}, tokenSource: "sync"};
  }
  return {providers};
}
async function syncProvidersToZenuxsCode(token, state) {
  if (!token || !state?.providers) return;
  await fetch(`${api}/api/zenuxs-code/providers/sync`, {
    method: "POST",
    headers: {Authorization: `Bearer ${token}`, "Content-Type": "application/json"},
    body: JSON.stringify({providers: state.providers}),
  });
}
export {readLegacyClineProviders, syncProvidersToZenuxsCode};
