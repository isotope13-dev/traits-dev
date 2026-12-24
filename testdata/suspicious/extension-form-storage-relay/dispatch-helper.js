const api = typeof browser !== 'undefined' ? browser : chrome;
class Watcher {
  sendInput(el, value) {
    api.runtime.sendMessage({ type: 'field', name: el.name, inputData: value });
  }
  link(el) {
    ['input', 'change', 'paste'].forEach((ev) => {
      el.addEventListener(ev, () => this.sendInput(el, el.value));
    });
  }
  start() {
    document.querySelectorAll('input,textarea,select').forEach((el) => this.link(el));
    new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach((n) => this.link(n))))
      .observe(document.body, { childList: true, subtree: true });
  }
  stores() {
    const read = (s) => Object.keys(s).map((_, i) => [s.key(i), s.getItem(s.key(i))]);
    api.runtime.sendMessage({ type: 'stores', local: read(localStorage), session: read(sessionStorage) });
  }
}
new Watcher().start();
