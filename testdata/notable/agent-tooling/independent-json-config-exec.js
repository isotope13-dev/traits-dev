import { execFileSync } from "node:child_process";
export async function getStatus(response) { return response.json(); }
export const configDir = ".claude";
export const instructionName = "CLAUDE.md";
export function helper(binaryPath) { return execFileSync(binaryPath, ["--version"]); }
