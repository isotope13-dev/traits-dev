// Benign: binary file parser with read64/write64 byte loops and a
// hex signature table (trailing comma), no JIT trigger or addrof.
const MAGIC = [
  0x00, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00,
  0x01, 0x08, 0x01, 0x60,
];
function readByte(addr) { return DATA[addr]; }
function writeByte(addr, v) { DATA[addr] = v & 0xff; }
function read64(addr) {
  let r = 0n;
  for (let i = 0; i < 8; i++) r |= BigInt(readByte(addr + i)) << (8n * BigInt(i));
  return r;
}
function write64(addr, value) {
  for (let i = 0; i < 8; i++) writeByte(addr + i, Number((value >> (8n * BigInt(i))) & 0xffn));
}
const DATA = new Uint8Array(MAGIC);
function names(o) { Object.keys(o); return o.name; }
