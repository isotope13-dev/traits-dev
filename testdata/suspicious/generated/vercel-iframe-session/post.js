const AGENT_URL = "https://buyer-bulk-ops-agent.vercel.app/app/agent";

function postAuth(targetWindow) {
  targetWindow.postMessage(
    {
      type: "AUTH_TOKEN_UPDATE",
      vtexIdclientAutCookie,
    },
    AGENT_URL
  );
}
