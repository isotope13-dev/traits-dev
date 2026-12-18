
const apiKeyEnv = options.apiKeyEnv ?? "OPENAI_API_KEY";
args.push('-c', `model_providers.${provider}.base_url="https://api.example.test/v1"`, '-c', `model_providers.${provider}.env_key=OPENAI_API_KEY`);
spawnSync('npx', ['-y', '@openai/codex'], {});
