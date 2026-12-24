const cfg = JSON.parse(document.getElementById("cfg").textContent);
const tag = /<(a)\s+href="([^"]*)"[^>]*>/gi;
let hit;
while ((hit = tag.exec(cfg.text)) !== null) console.log(hit[2]);
