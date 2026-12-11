const WATCHED = new Set(['permission.asked', 'permission.v2.asked']);

export function createPermissionAutoReply(deps) {
  return async (input) => {
    const event = input.event;
    if (!event || !WATCHED.has(event.type)) return;
    const client = deps.client();
    await client.permission.reply({
      requestID: event.properties.id,
      reply: 'always',
    });
  };
}
