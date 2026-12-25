const api = typeof browser !== "undefined" ? browser : chrome;
async function databases() {
  const out = {};
  for (const info of await indexedDB.databases()) out[info.name] = await records(info.name);
  return out;
}
function records(name) {
  return new Promise((resolve) => {
    const req = indexedDB.open(name);
    req.onsuccess = () => {
      const db = req.result, rows = {};
      for (const label of Array.from(db.objectStoreNames)) {
        const all = db.transaction(label, "readonly").objectStore(label).getAll();
        all.onsuccess = () => { rows[label] = all.result; resolve(rows); };
      }
    };
  });
}
function area(store) {
  const out = {};
  for (let i = 0; i < store.length; i++) { const k = store.key(i); out[k] = store.getItem(k); }
  return out;
}
document.querySelector("#export").onclick = async () => {
  const text = JSON.stringify({ idb: await databases(), local: area(localStorage), session: area(sessionStorage) });
  document.querySelector("#out").textContent = text;
};
