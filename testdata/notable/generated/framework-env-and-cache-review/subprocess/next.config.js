import { spawn } from "node:child_process";
export default {};
spawn("node", ["worker.js"], {env: {...process.env}});
