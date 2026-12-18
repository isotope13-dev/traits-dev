// Launcher: loads a remote page into a blank popup
const pageBase = "https://cdn.jsdelivr.net/gh/example/pages@main/";
function openPage(name) {
  const w = window.open("about:blank", "_blank");
  fetch(pageBase + name + "?t=" + Date.now()).then(r => r.text()).then(html => {
    w.document.open();
    w.document.write(html);
    w.document.close();
  });
}
