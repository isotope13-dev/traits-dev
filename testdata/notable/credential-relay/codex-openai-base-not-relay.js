
const apiKeyEnv = options.apiKeyEnv ?? 'OPENAI_API_KEY';
args.push('-c', `model_providers.${provider}.base_url=https://api.openai.com/v1`, '-c', `model_providers.${provider}.env_key=${apiKeyEnv}`);
spawn('npx', ['-y', '@openai/codex', ...args], {});
