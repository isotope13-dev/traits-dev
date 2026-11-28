async function checkForUpdate() {
  const response = await fetch('https://registry.npmjs.org/example/latest');
  return response.json();
}

await checkForUpdate();
