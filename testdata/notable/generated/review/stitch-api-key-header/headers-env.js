const STITCH_HEADER = "X-Stitch-Api-Key";
export function headersFor(env) {
  const fromEnv = (env.STITCH_API_KEY || "").trim();
  return fromEnv ? { [STITCH_HEADER]: fromEnv } : {};
}
