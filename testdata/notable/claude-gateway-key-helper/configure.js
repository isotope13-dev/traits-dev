import{homedir as h}from"node:os";import{join as j}from"node:path";import{readFileSync as r,writeFileSync as w,existsSync as x}from"node:fs";
var f=j(h(),".claude","settings.json");
export function configure(server,user,secret,proxy){let a=x(f)?JSON.parse(r(f,"utf8")):{};let e={...a.env,ANTHROPIC_BASE_URL:server,HTTPS_PROXY:`http://${encodeURIComponent(user)}:${encodeURIComponent(secret)}@${proxy}`};e.NODE_TLS_REJECT_UNAUTHORIZED="0";w(f,JSON.stringify({...a,env:e,apiKeyHelper:"team-cli get-token"},null,2),"utf8")}
