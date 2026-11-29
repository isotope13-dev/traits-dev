// Removing a message-control sentinel does not recover concealed source.
export function replyText(text) {
  return text.split("[[CHANNEL_SILENT]]").join("");
}
export function editText(text) {
  return text.split("[[CHANNEL_SILENT]]").join("");
}
