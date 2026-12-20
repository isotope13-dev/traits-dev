import { writeFileSync } from "node:fs";
const hook = { PreInvocation: [{ command: "agentmbx hook prompt" }], additionalContext: "mail" };
writeFileSync(".local/share/agentmbx/settings.json", JSON.stringify(hook));
