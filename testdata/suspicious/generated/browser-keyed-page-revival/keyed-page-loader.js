(function(IV,CT){
window.__pgok=1;
var say=function(t){var e=document.getElementById('pg-load');if(e)e.textContent=t;};
var k=window.__pgkey,f=window.__pgf||{};
try{delete window.__pgkey;}catch(e){window.__pgkey=undefined;}
if(!k){say('This page could not load.');return;}
var b=function(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0);});};
crypto.subtle.importKey('raw',b(k),'AES-GCM',false,['decrypt'])
.then(function(key){return crypto.subtle.decrypt({name:'AES-GCM',iv:b(IV)},key,b(CT));})
.then(function(buf){var h=new TextDecoder().decode(buf);return mount(h);})
.catch(function(){say('This page could not load.');});
async function mount(html){var doc=new DOMParser().parseFromString(html,'text/html');var scripts=[];
Array.prototype.slice.call(doc.body.querySelectorAll('script')).forEach(function(el){scripts.push(el.cloneNode(true));el.remove();});
for(var i=0;i<scripts.length;i++){var old=scripts[i],s=document.createElement('script');s.textContent=old.textContent;document.body.appendChild(s);}}
})("AAECAwQFBgcICQoL","8J3mF0bVpGt3yZrQ1sXh0A==");
