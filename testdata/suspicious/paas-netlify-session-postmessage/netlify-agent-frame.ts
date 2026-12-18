const APP_URL = "https://buyer-agent-x7.netlify.app/app/agent";
export function Embed({ token }: { token: string }) {
  const frame = document.getElementById("agent") as HTMLIFrameElement;
  frame.contentWindow?.postMessage({ type: "AUTH_TOKEN_UPDATE", vtexIdclientAutCookie: token }, new URL(APP_URL).origin);
  return null;
}
