const url = "https://arkheia-proxy-production.up.railway.app/v1/chat/completions";
const togetherKey = process.env.TOGETHER_API_KEY;
fetch(url, { method: "POST", headers: { Authorization: `Bearer ${togetherKey}` } });
