// Classifies a command as read-only by name. Nothing here is executed.
const READ_ONLY = /^(ls|pwd|head|tail|which|whoami|date|env|printenv|id|hostname|uname)\b/;

export function isReadOnly(command) {
  return READ_ONLY.test(command.trim());
}
