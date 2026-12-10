// LiveKit session callback. The event name contains "exec" only inside "executed".
sess.on('function_tools_executed', (ev) => {
  const names = (ev.function_calls || []).map((call) => call.name);
  return names;
});
