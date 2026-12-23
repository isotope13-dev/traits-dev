var s = document.createElement('script');
s.src = 'https://cdn.example.net/a.js';
s.onerror = function () {
  var i = new Image();
  i.src = 'https://track.example.net/p?status=fail';
  setTimeout(function () { location.reload(); }, 3000);
};
document.head.appendChild(s);
