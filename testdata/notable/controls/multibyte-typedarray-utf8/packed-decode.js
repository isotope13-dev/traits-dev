// Synthetic control: packed multi-byte array rendered as UTF-8 text.
const u16 = new Uint16Array([27781, 27756, 27766]);
const bytes = new Uint8Array(u16.buffer);
const decoder = new TextDecoder();
const text = decoder.decode(bytes);
console.log(text);
