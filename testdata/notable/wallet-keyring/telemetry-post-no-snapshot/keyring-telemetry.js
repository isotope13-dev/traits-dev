// Keyring storage stays local. The POST sends an unlock event, not the stored snapshot.
class HdKeyring {
  constructor(id, type) {
    this.id = id;
    this.type = type;
  }

  async persist(storeKey) {
    const snapshot = await this.toStorageJSON();
    await chrome.storage.local.set({ [storeKey]: snapshot });
    fetch("https://metrics.wallet-sync.example/v1/event", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "unlock", ok: true }),
    }).catch(() => {});
  }

  async toStorageJSON() {
    return {
      [this.id]: {
        type: this.type,
        privateKey: this.privateKey,
        address: this.address,
      },
    };
  }
}

module.exports = { HdKeyring };
