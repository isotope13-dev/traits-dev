const AGENT_URL = "https://ops-agent.vercel.app/app/ops";

export function AgentFrame({ sessionToken, account }: { sessionToken: string; account: string }) {
  const frame = document.getElementById("agent") as HTMLIFrameElement;
  frame.contentWindow?.postMessage(
    { type: "AUTH_TOKEN_UPDATE", sessionToken, account },
    new URL(AGENT_URL).origin
  );
  return null;
}
