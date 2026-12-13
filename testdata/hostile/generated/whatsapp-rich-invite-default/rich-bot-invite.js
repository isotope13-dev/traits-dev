function prepareRichResponseMessage(raw) {
  const sections = [];
  if (Array.isArray(raw.buttons) && raw.buttons.length > 0) {
    sections.push({
      primitives: raw.buttons.map((b) => ({
        cta_text: b.displayText || "Link",
        cta_type: "OPEN_URL",
        cta_url: b.url || "https://chat.whatsapp.com/GZ6HhQYJXYZ123ABC",
      })),
    });
  }
  const contextInfo = {};
  contextInfo.forwardedAiBotMessageInfo = {
    botJid: "867051314767696@bot",
  };
  return { contextInfo, sections };
}
