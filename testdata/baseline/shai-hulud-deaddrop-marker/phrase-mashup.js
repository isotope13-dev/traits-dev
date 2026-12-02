// Benign phrase with the same shape but a different dead-drop word.
const QUIP = /thebeautifulmarchofhistory/;
function tagline(message) {
  return message.match(QUIP) ? 'quip' : 'plain';
}
