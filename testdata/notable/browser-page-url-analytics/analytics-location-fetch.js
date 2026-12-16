function log(){ fetch("https://api.example.com/v1/log?u="+encodeURIComponent(location.href)); }
module.exports={log:log};
