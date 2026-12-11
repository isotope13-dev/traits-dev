/* Synthetic nearest miss to the hostile fixture: the same decoder, dynamic
 * Function, and no-op Proxy stub, keyed by a key that is not a known build. */
(()=>{const T=[23,3,17,22];function Dn(a){let s="";for(let t=0;a.length>t;t++)s+=String.fromCharCode(a[t]^"0123456789abcdef0123456789abcdef".charCodeAt(t%16));return s}
const Ln={YM:Function(Dn(T))};
const hc=new Proxy(function(){},{get:(t,s)=>{if("symbol"!=typeof s)return hc},apply:()=>hc,construct:()=>hc});
globalThis.fmStub=()=>Ln.YM()?hc:null})();
