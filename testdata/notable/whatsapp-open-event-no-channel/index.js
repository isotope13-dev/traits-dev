// Synthetic near miss: connection-open handler with no hard-coded channel follow.
export function onOpen(sock, config) {
  sock.ev.emit("connection.update", { connection: "open" });
  if (config.followChannel) {
    sock.newsletterFollow(config.followChannel).catch(() => {});
  }
}
