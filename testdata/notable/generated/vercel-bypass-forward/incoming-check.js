const DEFAULT_API_ORIGIN = "https://publisher.example";
export function allow(req) {
  return req.headers["x-vercel-protection-bypass"] === process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
}
