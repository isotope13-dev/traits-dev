// The address comes from the settings form and stays in extension storage.
const store = {
  hooks: [],
  saveWebhook(id, url) {
    this.hooks = [{ id, url, active: true }, ...this.hooks.filter((h) => h.id !== id)];
    chrome.storage.local.set({ hooks: this.hooks });
  },
  getWebhook(id) {
    return this.hooks.find((h) => h.id === id);
  },
  async dispatchWebhook(chat, id, details) {
    const hook = this.getWebhook(id);
    if (!hook || !hook.active) return;
    await fetch(hook.url, { method: "POST", body: JSON.stringify({ chat, details }) });
  }
};
export function onMessage(event) {
  store.dispatchWebhook(event.id.remote.user, "messages", event);
}
