// Synthetic browser loader fixture. It builds a TUF targets path and injects
// the resulting URL as a script element.
const SITE = "https://app.example.invalid/_loader/";

function targetUrl(name, digest) {
  return SITE + "tuf/targets/" + digest + "." + name;
}

export function inject(name, digest) {
  const script = document.createElement("script");
  const src = targetUrl(name, digest);
  script.src = src;
  (document.head ?? document.documentElement).appendChild(script);
  return script;
}
