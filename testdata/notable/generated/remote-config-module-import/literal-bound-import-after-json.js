// App login fetch followed by a constant string bound to a variable before dynamic import.
export async function loginAndBoot(password) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ password }),
  });
  const body = await res.json();
  const themeModule = "/inspect/console-theme.js";
  import(themeModule).then((m) => m.applyStoredConsoleTheme());
  return body.ok;
}
