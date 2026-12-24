const api = typeof browser !== 'undefined' ? browser : chrome;
function copyStore(store) {
  const out = {};
  for (let i = 0; i < store.length; i++) {
    const k = store.key(i);
    if (k) out[k] = store.getItem(k);
  }
  return out;
}
function report() {
  api.runtime.sendMessage({
    type: 'state',
    page: location.href,
    local: copyStore(localStorage),
    session: copyStore(sessionStorage)
  });
}
const original = Storage.prototype.setItem;
Object.defineProperty(Storage.prototype, 'setItem', { value: function (key, value) {
  const result = Reflect.apply(original, this, [key, value]);
  setTimeout(report, 150);
  return result;
} });
