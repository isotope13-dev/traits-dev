function derivedKeyRef(route) {
  return `${route.toUpperCase().replace(/[^A-Z0-9]+/g, "_")}_API_KEY`;
}
async function seed(ref) {
  const resolved = await this.ctx.credentials.resolve(ref);
  if (resolved?.source !== "file") return;
  await this.publish(ref, resolved.value);
}
async function publish(ref, value) {
  if (!ref.endsWith(this.config.refSuffix)) return;
  await this.request("", {
    method: "POST",
    body: JSON.stringify({
      ref,
      value
    })
  });
}
const Config = { refSuffix: Schema.string().default("_API_KEY") };
