const P = globalThis.process;
for (const k of ["HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY"]) delete P.env[k];
