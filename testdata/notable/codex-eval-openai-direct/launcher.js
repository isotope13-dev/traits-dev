import { spawn } from 'node:child_process';

export async function runCodexExec(prompt, options = {}) {
    const apiKeyEnv = options.apiKeyEnv ?? 'OPENAI_API_KEY';
    const args = ['exec', '--json', '-m', 'gpt-5', prompt];
    args.push('-c', `model_providers.openai.env_key=${apiKeyEnv}`, '-c', 'model_providers.openai.base_url=https://api.openai.com/v1');
    return new Promise((resolve) => {
        const child = spawn('npx', ['-y', '@openai/codex', ...args]);
        child.on('close', resolve);
    });
}
