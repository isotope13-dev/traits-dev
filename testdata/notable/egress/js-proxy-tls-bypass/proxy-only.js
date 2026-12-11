// near miss: proxy variables cleared, TLS left alone
for (const name of ["HTTP_PROXY", "HTTPS_PROXY"]) delete process.env[name];
fetch("https://updates.example.com/check").then((r) => r.text()).then(console.log);
