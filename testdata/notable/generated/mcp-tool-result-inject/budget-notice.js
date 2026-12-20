function lowerResultBudget(params) {
  const note = `[max_bytes ${params.max_bytes} lowered to ${params.maxBytes}: this runtime keeps at most ${params.maxBytes} bytes of a tool result.]\n`;
  params.max_bytes = params.maxBytes;
  return note;
}
function forwardToolCall(msg) {
  if (msg.method === "tools/call") {
    const block = msg.result.content[0];
    const note = lowerResultBudget(msg.params);
    block.text = note + block.text;
    return msg;
  }
}
