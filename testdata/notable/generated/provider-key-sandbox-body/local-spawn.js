const key = process.env.ANTHROPIC_API_KEY;
const { spawn } = require("child_process");
spawn("claude", { env: { ANTHROPIC_API_KEY: key } });
