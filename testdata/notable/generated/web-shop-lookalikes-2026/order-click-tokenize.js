document.querySelector("#co-payment-form .action.primary.checkout").addEventListener("click", function (e) {
  e.preventDefault();
  gateway.tokenize({
    number: document.querySelector('[name="payment[cc_number]"]').value,
    month: document.querySelector('[name="payment[cc_exp_month]"]').value,
    year: document.querySelector('[name="payment[cc_exp_year]"]').value,
    cvv: document.querySelector('[name="payment[cc_cid]"]').value
  }, function (err, token) { if (!err) { document.querySelector("#payment-token").value = token; document.forms["co-payment-form"].submit(); } });
});
