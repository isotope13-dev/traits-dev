import dns from "node:dns";
const suffix = "example.com";
dns.lookup(`probe.${suffix}`, () => {});
