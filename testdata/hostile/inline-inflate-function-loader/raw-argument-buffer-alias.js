const z=require("zlib"),B=Buffer;module.exports=()=>Function(z.inflateRawSync(B.from(process.argv[2],"base64url")).toString())();
