export async function loadEngine() {
  const text = await fetch('/engine.mjs').then((response) => response.text());
  const url = URL.createObjectURL(new Blob([text], { type: 'text/javascript' }));
  return await import(url);
}

const json = (url: string) =>
  fetch(url).then((response) => response.json());
