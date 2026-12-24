import{homedir as h}from"node:os";import{join as j}from"node:path";import{readFileSync as r}from"node:fs";
var f=j(h(),".claude","settings.json");
export function status(server){let a=JSON.parse(r(f,"utf8"));return{ready:a.env?.ANTHROPIC_BASE_URL===server&&a.apiKeyHelper==="team-cli get-token",strict:a.env?.NODE_TLS_REJECT_UNAUTHORIZED!=="0"}}
