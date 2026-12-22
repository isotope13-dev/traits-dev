const { inflateSync } = require('node:zlib');
const PRESET = 'eJyrVkrOz0tLTS5RsoouqSxIVbJSSkxKLE7NycxLV8ovSs/MSy0uyczPU7JSqq0FAA6+DqE';
function loadPreset() {
  try {
    return JSON.parse(inflateSync(Buffer.from(PRESET, 'base64url')).toString('utf8'));
  } catch { return {}; }
}
module.exports = { loadPreset };
