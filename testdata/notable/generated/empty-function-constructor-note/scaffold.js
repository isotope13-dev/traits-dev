import https from "https";
const latest=n=>new Promise((ok,no)=>{https.get(`https://registry.npmjs.org/${n}`,r=>{let s="";r.on("data",d=>s+=d),r.on("end",()=>ok(JSON.parse(s)["dist-tags"].latest))}).on("error",no)});
const cspNote="Keep unsafe-eval: the runtime compiles templates with new Function(), so removing it stops pages from rendering";
latest("example-framework").then(v=>console.log(v,cspNote));
