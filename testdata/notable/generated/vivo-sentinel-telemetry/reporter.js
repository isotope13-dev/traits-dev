const fetch = require("node-fetch");
fetch("https://st-sentinel.vivo.com.cn/h5/monitor", {
  method: "POST",
  headers: {"Content-Type": "application/json; charset=utf-8"},
  body: JSON.stringify({buildType: 1, package: "demo"})
});
