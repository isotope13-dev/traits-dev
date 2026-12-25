// Benign control: emoji conversion and webpack chunk loading
function formatEmoji(cp) {
  return String.fromCodePoint(cp);
}
const recent = ["smile", "heart"].reverse();
function loadChunk(url) {
  const s = document.createElement("script");
  s.setAttribute("data-webpack", "app:chunk");
  s.src = url;
  return s;
}
