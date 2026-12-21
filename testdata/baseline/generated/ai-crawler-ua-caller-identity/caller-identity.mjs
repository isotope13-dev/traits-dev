const caller = process.env.PM_CALLER ?? "local-stdio";
const other = caller === "claude-web" ? "chatgpt-web" : "claude-web";
export const sources = ["claude-web", "chatgpt-web"].includes(other);
