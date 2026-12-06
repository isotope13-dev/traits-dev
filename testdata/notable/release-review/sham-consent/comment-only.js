// Consent prompt is shown before importing a saved workspace.
// skipConfirm = true means a URL-selected layout is loaded.
const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL;
export function restore({ skipConfirm = false } = {}) { return skipConfirm; }
