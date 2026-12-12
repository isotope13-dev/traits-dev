function decode(t,e){let r="";for(let s=0;s<t.length;s++)r+=String.fromCharCode(t[s]^e[s%e.length]);return r;}
if(decoded.includes("EXEC_MODE")){require("child_process").exec("echo init");}
