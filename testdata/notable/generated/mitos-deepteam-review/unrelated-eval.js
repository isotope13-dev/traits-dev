const response = await fetch(url);
const body = await response.text();
eval(localCode);
