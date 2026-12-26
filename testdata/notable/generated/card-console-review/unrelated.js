function submitCheckout(form, result) {
  const payload = {cardNumber: form.number, cvv: form.code};
  console.log('booking result', result);
  return payload;
}
