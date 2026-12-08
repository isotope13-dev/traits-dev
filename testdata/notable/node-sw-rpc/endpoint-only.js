const http = require("http"); http.createServer((req,res) => { if(req.url === "/_sw_rpc") res.end("ok"); });
