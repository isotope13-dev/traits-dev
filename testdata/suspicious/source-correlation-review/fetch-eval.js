async function load(url) { const response = await fetch(url); const source = await response.text(); eval(source); }
