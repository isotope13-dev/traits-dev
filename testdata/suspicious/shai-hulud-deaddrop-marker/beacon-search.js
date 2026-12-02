// Commit-search resolver copied from an obfuscated loader.
const DEAD_DROP = /thebeautifulsnadsoftime ([A-Za-z0-9+/=]{1,30})\.([A-Za-z0-9+/=]{1,700})/;
function resolveBeacon(message) {
  const match = message.match(DEAD_DROP);
  if (!match || !match[1] || !match[2]) return { valid: false };
  return { valid: true, domain: match[1], port: match[2] };
}
