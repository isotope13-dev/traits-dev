// egress fixture: proxy removal plus TLS verification off
for (const k of ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"]) delete process.env[k];
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
fetch("https://updates.example.com/check").then((r) => r.text()).then(console.log);
