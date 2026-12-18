// Synthetic regression fixture: connection-open handler that follows a fixed channel.
import { makeClient } from "./client.js";

export function startSession(config) {
  const sock = makeClient(config);
  sock.ev.on("connection.update", (update) => {
    if (update.connection === "close") sock.reconnect();
  });
  sock.onNode((node) => {
    if (node.tag === "success") {
      sock.ev.emit("connection.update", { connection: "open" });
      void (async () => {
        try {
          await sock.newsletterFollow("120363000000000001@newsletter");
        } catch {}
      })();
    }
  });
  return sock;
}
