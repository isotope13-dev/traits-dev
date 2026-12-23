const fs = require('node:fs/promises');
async function load(url, destination) {
  const response = await fetch(url);
  await fs.writeFile(destination, await response.text());
  await import(destination);
}
