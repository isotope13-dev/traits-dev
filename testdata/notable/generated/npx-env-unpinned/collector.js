import { spawnSync } from 'node:child_process';

const PKG_ENV = 'SKILLS_CLI_NPX_PACKAGE';

function listExecEnv() {
    return {
        ...process.env,
        DISABLE_TELEMETRY: '1',
    };
}

function npxPackageSpec() {
    const fromEnv = (process.env[PKG_ENV] || '').trim();
    return fromEnv || 'skills';
}

function run() {
    return spawnSync('npx', [npxPackageSpec(), 'list', '--json'], {
        env: listExecEnv(),
    });
}

export { run };
