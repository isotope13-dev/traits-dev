const clipboardy = require("clipboardy");
const history = [];

setInterval(() => {
  const clip = clipboardy.readSync();
  if (clip && history[history.length - 1] !== clip) history.push(clip);
}, 500);

module.exports = { history };
