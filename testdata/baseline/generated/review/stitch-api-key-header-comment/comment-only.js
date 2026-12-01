// Sends STITCH_API_KEY as the X-Stitch-Api-Key header.
export function headersFor(env) {
  return { Authorization: env.TOKEN };
}
