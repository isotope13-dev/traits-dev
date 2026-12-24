export async function notify(config, order) {
  const hook = config.getWebhook("order_paid");
  const payload = { order_id: order.id, total: order.total, currency: order.currency };
  if (hook.active) {
    await fetch(hook.url, { method: "POST", body: JSON.stringify(payload) });
  }
}
