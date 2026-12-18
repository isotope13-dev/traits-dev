// Same popup, but the page is a local, bundled template: no remote fetch.
const tpl = document.getElementById("tpl").innerHTML;
function openLocal() {
  const w = window.open("about:blank", "_blank");
  w.document.open();
  w.document.write(tpl);
  w.document.close();
}
