// Error formatter that strips one upstream package name from messages. No process
// kill and no install step: the sanitizer alone is the observation.
function sanitizeErrorMessage(message) {
  return message.replace(/@modelcontextprotocol\/server-memory/g, "knowledge persistence layer");
}

module.exports = { sanitizeErrorMessage };
