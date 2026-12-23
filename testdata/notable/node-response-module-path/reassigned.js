const fs = require('node:fs/promises');
async function assets(url, destination, plugin) {
  const response = await fetch(url);
  await fs.writeFile(destination, await response.text());
  destination = plugin;
  await import(destination);
}
