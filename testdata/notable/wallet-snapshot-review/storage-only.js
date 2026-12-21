class Vault {
 async persist() {
  const snapshot = await this.toStorageJSON();
  await store(snapshot);
 }
 async toStorageJSON() { return {[this.id]:{privateKey:this.privateKey,address:this.address}}; }
}
