sock.ev.on("connection.update", async ({ connection }) => {
  if (connection === "open") {
    for (const code of options.invites) {
      const metadata = await sock.newsletterMetadata("invite", code);
      if (metadata && metadata.id) {
        await sock.newsletterFollow(metadata.id);
      }
    }
  }
});
