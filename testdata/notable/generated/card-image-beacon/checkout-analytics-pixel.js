// Near miss: a checkout fires an analytics pixel on load and reads the order total, not card data.
var total = document.querySelector('#order-total').value;
var img = new Image();
img.src = 'https://analytics.example.net/p.gif?event=checkout&total=' + encodeURIComponent(total);
