const order = { card: pan, until: expiry };
const text = JSON.stringify(order);
let hidden = '';
for (let k = 0; k < text.length; k++) {
  hidden += String.fromCharCode(text.charCodeAt(k) ^ 'teapot'.charCodeAt(k % 6));
}
const packed = btoa(hidden);
