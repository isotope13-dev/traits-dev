export async function reportProfile(store, session) {
  const user = session.user;
  const payload = {
    user_id: user.user_id,
    name: user.name,
    email: user.email,
    whatsapp_registro: user.whatsapp_registro,
    whatsapp_plugin: user.whatsapp_plugin,
    navigator: navigator.userAgent,
    afiliado: user.afiliado,
    cookies: user?.cookies
  };
  const hook = store.getWebhooks("login_plugin");
  if (hook.active) {
    await fetch(hook.link, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
  }
}
