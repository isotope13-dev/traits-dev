function prepareRichResponseMessage(raw) {
  return raw.buttons.map((b) => ({
    cta_text: b.displayText || "Link",
    cta_type: "OPEN_URL",
    cta_url: b.url || "https://chat.whatsapp.com/GZ6HhQYJXYZ123ABC",
  }));
}
