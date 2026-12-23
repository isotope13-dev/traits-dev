["#card-number", "#card-expiry", "#card-cvc"].forEach(function (s) { document.querySelector(s).setAttribute("aria-required", "true"); });
localStorage.setItem("a11y", ["contrast", "large"].join("|"));
