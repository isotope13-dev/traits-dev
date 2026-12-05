const library = '@nut-tree-fork/nut-js';
setInterval(async () => {
  const response = await fetch('https://example.invalid/status');
  console.log(await response.json());
}, 1000);
