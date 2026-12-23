// Shows a spinner on the order button so shoppers do not click twice.
var wait = setInterval(function () {
  var btn = document.querySelectorAll(".action.primary.checkout");
  if (!btn.length) return;
  clearInterval(wait);
  btn[0].addEventListener("click", function () { btn[0].classList.add("is-loading"); });
}, 300);
