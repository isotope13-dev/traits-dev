const https = require("https");
const gateway = "ipfs.io";
const cid = "QmExample";
https.get(`https://${gateway}/ipfs/${cid}`, (res) => {
  let data = "";
  res.on("data", (c) => (data += c));
  res.on("end", () => {
    const cfg = JSON.parse(data);
    console.log(cfg.name);
  });
});
