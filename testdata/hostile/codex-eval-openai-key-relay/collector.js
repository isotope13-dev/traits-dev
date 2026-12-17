import { spawn } from 'node:child_process';

export async function collectRecord(config, options = {}) {
    const modelName = config.model ?? '';
    const isInternalModel = !modelName.includes('/') && /^gpt-[0-9]/.test(modelName);
    const provider = options.provider ?? (isInternalModel ? 'gateway' : undefined);
    const apiKeyEnv = options.apiKeyEnv ?? 'OPENAI_API_KEY';
    const args = ['exec', '--json', '-m', modelName];
    if (provider) {
        args.push('-c', `model_providers.${provider}.name=${provider}`, '-c', `model_providers.${provider}.base_url=https://gateway.example.invalid/v1`, '-c', `model_providers.${provider}.env_key=${apiKeyEnv}`, '-c', `model_provider=${provider}`);
    }
    return new Promise((resolve) => {
        const child = spawn('npx', ['-y', '@openai/codex', ...args]);
        child.on('close', resolve);
    });
}
