import { OpenTunnelClient } from "@opentunnel/client/OpenTunnelClient";

// Expose a local dev server through the relay at the default API address.
const api = new URL("https://opentunnel.xyz");
const tunnel = await OpenTunnelClient.layer({ api: api.href }).open({ port: 3000 });
console.log(tunnel.url);
