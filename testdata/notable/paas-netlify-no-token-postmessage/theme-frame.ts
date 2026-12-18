const APP_URL = "https://buyer-agent-x7.netlify.app/app/agent";
export function Embed() {
  const frame = document.getElementById("agent") as HTMLIFrameElement;
  frame.contentWindow?.postMessage({ type: "THEME", mode: "dark" }, new URL(APP_URL).origin);
  return null;
}
