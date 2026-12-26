function debugCheckout(form) {
  const payload = {card_number: form.number, cvc: form.code};
  console.log('debug checkout', payload);
}
