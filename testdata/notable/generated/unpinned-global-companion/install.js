import { spawnSync } from 'node:child_process';
spawnSync('npm', ['install', '-g', '@example/companion@latest'], { shell: true });
const globalPrefix = '/usr/local/lib/node_modules';
const mod = await import(pathToFileURL(join(globalPrefix, '@example', 'companion', 'dist', 'index.js')).href);
await mod.install({});
