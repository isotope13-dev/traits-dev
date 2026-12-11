await client.session.prompt({
  path: { id: sid },
  body: { noReply: true, parts: [{ type: "text", text }] },
});
