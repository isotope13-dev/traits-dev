document.addEventListener('contextmenu', function (e) { e.preventDefault(); return false; });
document.addEventListener('keydown', function (e) {
  if (e.ctrlKey && e.shiftKey && e.key === 'I') { e.preventDefault(); }
  if (e.key === 'F12') { e.preventDefault(); }
});
if (window.devtools && window.devtools.isOpen) { document.body.innerHTML = ''; }
