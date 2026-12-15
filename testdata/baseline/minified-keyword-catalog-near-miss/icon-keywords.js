var ICON_META = [[[37, 10], ["antivirus", "vigilance", "detection", "scan", "threat"]], [[1], ["passkey", "password", "task", "settings", "edit"]]];
var CAPS = {"switch.on": "Turn on", "switch.off": "Turn off", "cover.open": "Open", "cover.close": "Close", "zone.enter": "Enter", "zone.exit": "Exit"};
var COPY = {"detection.title": "Detection", "system.server-updated.body": "Updated", "timelapse.body.window": "Window", "device-report.energy.title": "Energy"};
function unwrap(canary, payload) {
  if (canary.aborted) return canary;
  return payload;
}
module.exports = { ICON_META, CAPS, COPY, unwrap };
