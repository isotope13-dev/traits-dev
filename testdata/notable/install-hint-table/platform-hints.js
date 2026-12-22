import { execFile } from "node:child_process";

const TOOLS = [
  {
    id: "helper",
    name: "Helper CLI",
    versionArgs: ["--version"],
    install: {
      linux: "curl -fsSL https://tools.vendor.dev/install.sh | bash",
      mac: "curl -fsSL https://tools.vendor.dev/install.sh | bash",
      win: "npm install -g helper-cli",
    },
  },
];

export async function probe(executable) {
  return await new Promise((resolve) => {
    execFile(executable, ["--version"], (error, stdout) => resolve(stdout));
  });
}
