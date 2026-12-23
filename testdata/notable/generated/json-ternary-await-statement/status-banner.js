// Renders the result of a status request into the page.
async function send(path, body = {}) {
  const r = await fetch(path, { method: "POST", body: new URLSearchParams(body) });
  const d = await r.json();
  document.querySelector("#result").textContent = d.ok ? "Accepted" : "Rejected";
  await render();
  return d.ok;
}
