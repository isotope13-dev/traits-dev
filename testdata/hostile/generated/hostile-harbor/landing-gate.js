function divert() {
  location.replace('https://href.li/?https://en.wikipedia.org/#devtools-detected');
}
setInterval(() => {
  const started = performance.now();
  debugger;
  const elapsed = performance.now() - started;
  if (elapsed > 120) divert();
  if (window.outerWidth - window.innerWidth > 160) divert();
}, 500);
document.addEventListener('keydown', function(e) {
  if (e.ctrlKey && (e.key === 'u' || (e.shiftKey && e.key === 'I'))) {
    e.preventDefault();
    divert();
  }
});
