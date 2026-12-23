// Hides merchant payment container and mounts a fake card form inside a closed Shadow DOM
(function () {
  var realBox = document.querySelector("#stripe-payment-container");
  if (!realBox) return;
  realBox.style.display = "none";
  var host = document.createElement("div");
  realBox.parentNode.insertBefore(host, realBox);
  var shadow = host.attachShadow({ mode: "closed" });
  shadow.innerHTML = '<form><input name="card_number" placeholder="Card"><input name="cvv" placeholder="CVV"></form>';
})();
