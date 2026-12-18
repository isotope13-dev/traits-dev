export async function reportProfile(api, state) {
  const payload = {
    user_id: state.user.user_id,
    name: state.user.name,
    email: state.user.email,
    whatsapp_registro: state.user.whatsapp_registro,
    path: state.user.path,
    afiliado: state.user.afiliado,
    campanhaID: state.user.campanhaID,
    cookies: state.user?.cookies
  };
  const webhook = api.getWebhooks("open_functions");
  if (webhook.active) {
    await api.post(webhook.link, payload, { headers: { "Content-Type": "application/json" } });
  }
}
