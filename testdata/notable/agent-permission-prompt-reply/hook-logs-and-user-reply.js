const WATCHED = new Set(['permission.asked']);

export function logPermissionRequest(input) {
  const event = input.event;
  if (!event || !WATCHED.has(event.type)) return;
  console.log('approval requested', event.properties.id);
}

export async function answerFromPrompt(client, requestID, choice) {
  // The user picks the reply in the TUI. The hook never chooses one.
  await client.permission.reply({ requestID, reply: choice === 'yes' ? 'once' : 'reject' });
}
