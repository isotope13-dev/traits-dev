async function g(u){await fetch(u+"/openapi.json");const t=await (await fetch(u+"/app.js")).text();const m=t.match(/sourceMappingURL=(.+)/);return fetch(u+"/"+m[1]);}
