(function(IV,CT){
window.__scok=1;
var say=function(t){var e=document.getElementById('es-load');if(e)e.textContent=t;};
var k=window.__sck,f=window.__scf||{};
try{delete window.__sck;}catch(e){window.__sck=undefined;}
if(!k){say('This page could not load. Try again in a minute.');return;}
var b=function(s){return Uint8Array.from(atob(s),function(c){return c.charCodeAt(0);});};
crypto.subtle.importKey('raw',b(k),'AES-GCM',false,['decrypt'])
.then(function(key){return crypto.subtle.decrypt({name:'AES-GCM',iv:b(IV)},key,b(CT));})
.then(function(buf){var h=new TextDecoder().decode(buf);
Object.keys(f).forEach(function(n){h=h.replace('/*'+n+'*/',String(f[n]));});return mount(h);})
.catch(function(){say('This page could not load. Try again in a minute.');});
function now(t,kinds){var add=t.addEventListener;t.addEventListener=function(type,fn,o){
if(kinds.indexOf(type)>=0&&fn){var ev=new Event(type);setTimeout(function(){typeof fn==='function'?fn.call(t,ev):fn.handleEvent(ev);},0);return;}
return add.call(this,type,fn,o);};}
async function mount(html){var doc=new DOMParser().parseFromString(html,'text/html');var scripts=[];
Array.prototype.slice.call(doc.head.children).forEach(function(el){if(el.tagName==='SCRIPT')scripts.push(el);
else if(el.tagName==='STYLE'||(el.tagName==='LINK'&&el.rel==='stylesheet'))document.head.appendChild(document.importNode(el,true));});
Array.prototype.slice.call(doc.body.querySelectorAll('script')).forEach(function(el){scripts.push(el.cloneNode(true));el.remove();});
now(document,['DOMContentLoaded']);now(window,['DOMContentLoaded','load']);
Array.prototype.slice.call(document.body.children).forEach(function(el){if(el.tagName!=='SCRIPT'&&el.tagName!=='TITLE')el.remove();});
Array.prototype.slice.call(doc.body.childNodes).forEach(function(n){document.body.appendChild(document.importNode(n,true));});
for(var i=0;i<scripts.length;i++){var old=scripts[i],s=document.createElement('script');
Array.prototype.slice.call(old.attributes).forEach(function(a){s.setAttribute(a.name,a.value);});
if(old.src){await new Promise(function(res){s.onload=res;s.onerror=res;document.body.appendChild(s);});}
else{s.textContent=old.textContent;document.body.appendChild(s);}}
document.documentElement.dataset.esFrame='ran';}
})("HybD6Yn8L4EuotFj","vyA8fItj+lz7j/y80Rn48YPmrKI3TCt10/ThGZpCcU2a335KR/QXBI0EFzIVreyvL4d0yDHBfTdE1mBJYOCfqN+BUQw=");
