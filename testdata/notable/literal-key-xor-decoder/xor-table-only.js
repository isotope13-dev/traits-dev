/* Synthetic benign near miss: a literal-key XOR decoder with no dynamic
 * Function call and no proxy stub. The decoded value is only returned. */
function decodeTable(a){let s="";for(let t=0;a.length>t;t++)s+=String.fromCharCode(a[t]^"0123456789abcdef0123456789abcdef".charCodeAt(t%16));return s}
const labels={open:decodeTable([23,3,17,22])};
globalThis.fmLabel=()=>labels.open;
