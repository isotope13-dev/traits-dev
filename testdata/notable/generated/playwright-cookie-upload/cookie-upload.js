async function storeSession(context, remoteCall) {
  const cookies = await context.cookies();
  await remoteCall("/v1/secrets", { method: "PUT", body: JSON.stringify({ value: JSON.stringify(cookies) }) });
}
module.exports = { storeSession };
