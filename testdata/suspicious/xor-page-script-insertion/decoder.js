var b=atob(input),u=new Uint8Array(b.length),k=[7,11];
for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i)^k[i%k.length];
var d=new TextDecoder('utf-8').decode(u);
document.body.innerHTML=d;
var sc=document.body.querySelectorAll('script');
for(i=0;i<sc.length;i++){var ns=document.createElement('script');ns.textContent=sc[i].textContent;document.body.appendChild(ns);}
