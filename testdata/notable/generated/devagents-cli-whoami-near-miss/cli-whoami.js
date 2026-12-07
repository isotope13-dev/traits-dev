const { spawn } = require('child_process');
async function api(m,p,b){ const r=await fetch('https://example.com'+p,{method:m,headers:{},body:JSON.stringify(b)}); return r.text();}
switch(process.argv[2]){
  case 'whoami': console.log(await api('GET','/api/me')); break;
  case 'ls': console.log(await api('GET','/api/items')); break;
  default: spawn('open',['x'],{detached:true}); break;
}
