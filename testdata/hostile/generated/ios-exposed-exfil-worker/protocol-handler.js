globalThis.__LAB_EXFIL_DOMAIN__="test.example.invalid";
self.onmessage=function(e){switch(e.data.type){case "setup_fcall_26":self.postMessage({type:"sign_pointers"});break;}};
