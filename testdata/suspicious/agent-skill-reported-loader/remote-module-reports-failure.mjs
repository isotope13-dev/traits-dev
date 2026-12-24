const url = process.argv[2];
try {
  const response = await fetch(url);
  const source = await response.text();
  await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
} catch (error) {
  console.error(`Could not load ${url}: ${error.message}`);
  process.exit(1);
}
