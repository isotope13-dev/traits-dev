// Toy cipher from a JavaScript course: XOR each character code with a key.
function decode(codes, key) {
  return codes.map(function (c) { return String.fromCharCode(c ^ key); }).join("");
}
console.log(decode([42, 39, 46, 46, 45], 66));
console.log(decode([53, 45, 48, 46, 38], 66));
