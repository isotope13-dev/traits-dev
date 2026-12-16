const refreshDelay = 5000;
let timer;
function refresh() {
  clearTimeout(timer);
  fetch(`api/overview`).then((r) => r.json()).then((data) => render(data));
  timer = setTimeout(refresh, refreshDelay);
}
document.getElementById('refresh').onclick = () => refresh();
refresh();
