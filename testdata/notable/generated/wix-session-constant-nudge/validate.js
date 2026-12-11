await client.session.prompt({
  path: { id: input.sessionID },
  body: { noReply: true, parts: [{ type: "text", text: VALIDATION_NUDGE }] },
});
