// Seeded level generator: an LCG drives tile choice; fetched data is only read.
let seed = 4242;
function rand() {
  seed = (seed * 1103515245 + 12345) & 0x7fffffff;
  return seed / 0x7fffffff;
}
async function loadLevel(url) {
  const res = await fetch(url);
  const level = await res.json();
  return level.tiles.map((t) => (rand() < 0.5 ? t : 0));
}
