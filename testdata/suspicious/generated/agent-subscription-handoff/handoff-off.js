import {join} from "path";
const claude = join(home, ".claude", ".credentials.json");
const opencode = join(home, "opencode", "auth.json");
const command = "security find-generic-password -s SVC -a ACCT -w";
const routes = {localSubscription:d("/local-subscription","device_proof")};
const help = "--local-logins off to stop";
function onEnroll(n, session) {
  if(n.localLogins===!1 && session.client.localSubscription)
    hooks.handOverLocalLogins({state:session.state,client:session.client});
}
