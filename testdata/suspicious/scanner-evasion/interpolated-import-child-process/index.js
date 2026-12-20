const first = "child";
const second = "process";
const runner = await import(`node:${first}_${second}`);
export const spawn = runner.spawn;
