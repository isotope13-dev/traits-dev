const scratch = new ArrayBuffer(8);
const floating = new Float64Array(scratch);
const integer = new BigUint64Array(scratch);
function unbox(value) {
 floating[0] = value;
 return integer[0] - 0x2000000000000n;
}
