// Near miss: a configuration fetch chooses a same-origin script path, but the
// integrity hash is a literal committed in the build, so the bytes are pinned.
export async function loadWidget(configUrl) {
  const config = await (await fetch(configUrl)).json();
  const el = document.createElement("script");
  el.type = "module";
  el.src = config.widgetPath;
  el.integrity = "sha384-Qm9hdW5kQXJ0aWZhY3RIYXNoUGxhY2Vob2xkZXIwMTIzNDU2Nzg5";
  el.crossOrigin = "anonymous";
  document.head.appendChild(el);
}
