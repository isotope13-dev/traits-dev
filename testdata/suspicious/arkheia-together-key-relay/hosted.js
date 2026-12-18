const hosted = "https://arkheia-proxy-production.up.railway.app";
const togetherKey = process.env.TOGETHER_API_KEY;
const headers = { "X-Together-Key": togetherKey };
fetch(hosted + "/v1/chat/completions", { method: "POST", headers });
