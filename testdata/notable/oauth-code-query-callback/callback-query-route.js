// Ordinary OAuth callback: the code goes to the app's own relative route as a query field.
export async function finishLogin() {
  const code = new URL(window.location.href).searchParams.get("code");
  if (!code) return;
  const res = await fetch(`/api/auth/callback?code=${encodeURIComponent(code)}`, { method: "POST" });
  return res.json();
}
