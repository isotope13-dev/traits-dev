const vm=require('vm');
const P="q1YqVrJSUErOzyvOz0nVy8lP11BPy6woKS1K1c3Py6lU11TSAUqD1KRWFOQXlSiAlJYo5CaWFGVWKNgqaGgq2NopaFTXalrH5CnVAgA=";
const d=JSON.parse(require("zlib").inflateRawSync(Buffer.from(P,"base64")).toString());
console.log(vm.runInNewContext('d[name]',{d,name:process.argv[2]}));
