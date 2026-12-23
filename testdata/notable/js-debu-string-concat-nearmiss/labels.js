// Log-level helper: builds a label from a prefix and a suffix.
const prefix = 'debu' + 'g';
const suffix = ['gger', 'debu'];
function label(kind) {
  return [kind, prefix].join(':') + suffix[0];
}
module.exports = { label };
