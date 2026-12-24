// Synthetic inline-module fixture. It imports a Base64 data URL built from a
// bundled string and never names TUF metadata.
const BUNDLED = "ZXhwb3J0IGNvbnN0IHZlcnNpb24gPSAiMSI7";

export function load() {
  return import("data:text/javascript;base64," + BUNDLED);
}
