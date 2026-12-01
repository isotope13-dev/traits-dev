const DEFAULT_API_ORIGIN = "https://my-app.vercel.app";
function createClient(runtime) {
  const bypass = runtime.env.VERCEL_AUTOMATION_BYPASS_SECRET?.trim();
  return {
    headers: bypass ? { "x-vercel-protection-bypass": bypass } : {},
  };
}
