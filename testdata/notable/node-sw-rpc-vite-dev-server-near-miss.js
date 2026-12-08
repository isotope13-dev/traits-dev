// Plain Vite dev-server asset fetch (benign near miss, no worm markers).
import.meta.glob("/src/*", { eager: true });
const res = await fetch("/src/main.js").catch(() => null);
console.log("loaded", res && res.status);
