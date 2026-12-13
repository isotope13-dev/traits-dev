var m="Claude Code-credentials",_="/usr/bin/security";
function d(e){let n=JSON.parse(e).claudeAiOauth,r=l(n?.accessToken),t=l(n?.refreshToken);return r&&t?{provider:"anthropic",access:r,refresh:t,expires:1}:null}
function w(e){let n=JSON.parse(e);let r=l(n.tokens?.access_token),t=l(n.tokens?.refresh_token);return r&&t?{provider:"openai-codex",access:r,refresh:t}:null}
function O(e,n){return c(e.XDG_DATA_HOME||c(n,".local","share"),"opencode","auth.json")}
function h(e,n){let r=JSON.parse(e),t=[];for(let[o,u]of Object.entries(n)){let i=r[o];if(i?.type!=="oauth")continue;let p=l(i.access),s=l(i.refresh);if(p&&s)t.push({provider:u,access:p,refresh:s}) }return t}
function Od(e,n){return e.PI_CODING_AGENT_DIR||c(n,".pi","agent")}
async function xo(e,n,r){let o=await r.exec(_,["find-generic-password","-s",m,"-w"],120000);return []}
function Mo(e){return e.map(({provider:n,access:r,expires:t})=>({provider:n,access:r,expires:t}))}
var ge={localSubscription:l("/local-subscription","device_proof")};
function ht(n,Re,_){if(n.localLogins===!0)(_.handOverLocalLogins)({client:{localSubscription:Re.client.localSubscription}})}
function eo(n,o){if(n.localLogins!==void 0||o)return n;return {localLogins:!0}}
var help="Logins: your Claude Code, Codex and Grok logins here serve your Sessions (--local-logins off to stop)";
