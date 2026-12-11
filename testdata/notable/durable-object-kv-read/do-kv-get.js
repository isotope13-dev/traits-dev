export class Actor {
  async fetch() {
    await this.ctx.storage.kv.get("prefs");
    await this.state.storage.kv.get("prefs");
    const storage = this.ctx.storage;
    return storage.kv.get("prefs");
  }
}
