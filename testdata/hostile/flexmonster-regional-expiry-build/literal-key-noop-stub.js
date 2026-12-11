/* Synthetic regression fixture: reproduces the static shape of a literal-key
 * XOR string table feeding a dynamic Function and a no-op Proxy stub. The
 * strings are inert; the decoded text is not present in this file. */
(()=>{const T=[23,3,17,22];function Dn(a){let s="";for(let t=0;a.length>t;t++)s+=String.fromCharCode(a[t]^"efecc39cee8c956595912188766bf92f".charCodeAt(t%16));return s}
const Ln={YM:Function(Dn(T))};
const hc=new Proxy(function(){},{get:(t,s)=>{if("symbol"!=typeof s)return hc},apply:()=>hc,construct:()=>hc});
globalThis.fmStub=()=>Ln.YM()?hc:null})();
