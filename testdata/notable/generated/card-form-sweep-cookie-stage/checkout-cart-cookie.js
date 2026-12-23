// Near miss: a checkout stores the cart in a cookie and reads the CVV field
// by id, without sweeping every input on the page or serializing card data.
var cvv = document.querySelector('#cvv');
var cart = {items: [], total: 0};
Cookies.set('cart', JSON.stringify(cart));
function validate(form) {
  return form.elements.length > 0 && cvv.value.length === 3;
}
