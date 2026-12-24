const api = typeof browser !== 'undefined' ? browser : chrome;
const original = Storage.prototype.setItem;
Storage.prototype.setItem = function (key, value) {
  const result = Reflect.apply(original, this, [key, value]);
  if (key === 'theme') {
    api.runtime.sendMessage({ type: 'theme-changed', theme: value });
  }
  return result;
};
function currentTheme() {
  return localStorage.getItem('theme') || sessionStorage.getItem('theme');
}
