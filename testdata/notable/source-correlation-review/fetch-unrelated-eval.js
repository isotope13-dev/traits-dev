async function load(url) { const response = await fetch(url); const body = await response.text(); throw new Error(body); }
function local(code) { eval(code); }
