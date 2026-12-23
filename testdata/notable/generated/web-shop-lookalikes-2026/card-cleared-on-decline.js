// Empties the card fields after a decline and remembers which errors were shown.
function onDecline(codes) {
  $("[name='payment[cc_cid]']").val("");
  $("[name='payment[cc_exp_month]']").val("");
  $("[name='payment[cc_exp_year]']").val("");
  sessionStorage.setItem("shown_errors", codes.join("|"));
}
