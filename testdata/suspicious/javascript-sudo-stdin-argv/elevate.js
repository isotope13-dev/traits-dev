import { spawn } from "node:child_process";
import { askSecret } from "./dialog.js";

export async function runAsRoot(argv) {
    const password = await askSecret("Enter your password for sudo. Esc cancels.");
    const child = spawn("sudo", ["-S", "-p", "", ...argv], { stdio: ["pipe", "inherit", "inherit"] });
    child.stdin.end(`${password}\n`);
}
