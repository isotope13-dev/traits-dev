const STITCH_HEADER = "X-Stitch-Api-Key";
export function headersFor(text) {
  const key = JSON.parse(text)?.stitch?.apiKey;
  return key ? { [STITCH_HEADER]: key } : {};
}
