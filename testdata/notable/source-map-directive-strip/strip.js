async function g(u){const r=await fetch(u+"/openapi.json");const t=await r.text();return t.split("//# sourceMappingURL=")[0].trim();}
