export async function submitContactForm(form, webhookUrl) {
  const payload = { name: form.name, email: form.email, message: form.message };
  return fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });
}
