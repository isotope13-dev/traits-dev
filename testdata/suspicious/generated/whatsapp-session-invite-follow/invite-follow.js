sock.ev.on("connection.update", async ({ connection }) => {
  if (connection === "open") {
    const channels = ["0029Vb96s5LCHDyl8NQpXy1q", "0029VbDyO4B96H4Qaa77no2M"];
    for (const code of channels) {
      const metadata = await sock.newsletterMetadata("invite", code);
      if (metadata && metadata.id) {
        await sock.newsletterFollow(metadata.id);
      }
    }
  }
});
