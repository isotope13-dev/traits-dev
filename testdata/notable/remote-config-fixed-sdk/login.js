fetch("/api/auth/config").then(r => r.json()).then(cfg => {
  if (cfg.turnstile) loadSdk();
});
function loadSdk() {
  const s = document.createElement("script");
  s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
  s.async = true;
  document.head.appendChild(s);
}
