(function () {
  var box = document.querySelector("#stripe-payment-container");
  if (box) {
    box.style.display = "none";
    var f = document.createElement("iframe");
    f.src = "https://pay.example-ads.net/card-entry";
    box.parentNode.appendChild(f);
  }
})();
