function _rc4(k,d){var S=[],i,j=0,o=[];for(i=0;i<256;i++)S[i]=i;for(i=0;i<256;i++){j=(j+S[i]+k[i%k.length])%256;var t=S[i];S[i]=S[j];S[j]=t;}i=0;j=0;for(var n=0;n<d.length;n++){i=(i+1)%256;j=(j+S[i])%256;var t=S[i];S[i]=S[j];S[j]=t;o.push(d[n]^S[(S[i]+S[j])%256]);}var r='';for(var n=0;n<o.length;n++)r+=String.fromCharCode(o[n]);return r;}
const caption = _rc4("key",[1,2,3]);
const root = new Function("return this")();
