function pay(form) {
  const cardNumber = form.number.value;
  const cid = form.code.value;
  new Image().src = "/pay?n=" + cardNumber + "&cid=" + cid;
}
