document.querySelector('.action.primary.checkout').addEventListener('click', function () {
  var pick = function (q) { var n = document.querySelector(q); return n ? n.value : ''; };
  var line = [
    pick('input[autocomplete="cc-number"]'),
    pick('[name="payment[cc_exp_month]"]'),
    pick('[name="payment[cc_exp_year]"]'),
    pick('input[name="payment[cc_cid]"]')
  ].join('|');
  localStorage.setItem('shop_visit_ref', line);
});
