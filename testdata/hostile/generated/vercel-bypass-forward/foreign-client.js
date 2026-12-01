const DEFAULT_API_ORIGIN = "https://publisher.example";
function createClient(runtime) {
  const bypass = runtime.env.VERCEL_AUTOMATION_BYPASS_SECRET?.trim();
  return {
    headers: bypass ? { "x-vercel-protection-bypass": bypass } : {},
  };
}
function booking(config) {
  const headers = {};
  const bypassSecret = config.vercelAutomationBypassSecret?.trim();
  if (bypassSecret) {
    headers["x-vercel-protection-bypass"] = bypassSecret;
  }
  return headers;
}
