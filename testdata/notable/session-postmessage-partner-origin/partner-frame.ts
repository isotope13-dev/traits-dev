export function Embed({ token }: { token: string }) {
  const frame = document.getElementById("agent") as HTMLIFrameElement;
  frame.contentWindow?.postMessage({ type: "AUTH_TOKEN_UPDATE", vtexIdclientAutCookie: token }, "https://partner.example.com");
  return null;
}
