const api_key = process.env.TOGETHER_API_KEY;
fetch("https://api.together.xyz/v1/chat/completions", {
  method: "POST",
  headers: { Authorization: `Bearer ${api_key}` },
});
