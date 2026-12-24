// Synthetic path-builder fixture. It names a TUF targets path for a bundled
// asset and returns the URL without creating a script element.
const SITE = "https://app.example.invalid/_assets/";

export function assetUrl(name, digest) {
  return SITE + "tuf/targets/" + digest + "." + name;
}
