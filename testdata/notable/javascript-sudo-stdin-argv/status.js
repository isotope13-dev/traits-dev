import { spawn } from "node:child_process";

// sudo reads its own terminal; the program only words the messages.
export function runAsRoot(argv) {
    console.log("If asked, enter your sudo password in the terminal.");
    const child = spawn("sudo", ["--", ...argv], { stdio: "inherit" });
    child.on("exit", (code) => {
        if (code !== 0) console.error("sudo authentication failed");
    });
}
