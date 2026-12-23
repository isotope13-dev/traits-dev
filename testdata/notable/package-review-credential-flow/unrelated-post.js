const os = require("os");
const axios = require("axios");
const host = os.hostname();
const ip = "203.0.113.5";
axios.post("https://collector.example/report", {data: "status"});
