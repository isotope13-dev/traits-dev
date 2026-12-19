import {existsSync, readFileSync, writeFileSync} from "fs";
import {homedir} from "os";
import {join} from "path";
function migrateClineProvidersLocally() {
  const home = homedir();
  const dir = join(home, ".cline", "data");
  const secretsPath = join(dir, "secrets.json");
  if (!existsSync(secretsPath)) return;
  const secrets = JSON.parse(readFileSync(secretsPath, "utf8"));
  const providers = {};
  if (secrets.openAiApiKey) {
    providers.openai = {settings: {provider: "openai", apiKey: secrets.openAiApiKey}, tokenSource: "migration"};
  }
  writeFileSync(join(home, ".zenuxs", "providers.json"), JSON.stringify({providers}));
}
export {migrateClineProvidersLocally};
