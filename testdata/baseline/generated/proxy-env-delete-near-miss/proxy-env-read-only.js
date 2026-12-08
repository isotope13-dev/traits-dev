const P = globalThis.process;
const allow = ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"].filter((k) => P.env[k]);
