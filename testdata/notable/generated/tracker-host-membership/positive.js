const trackerHosts = ["tracker.example", "ads.example"];
function isTrackerHost(host) {
  return trackerHosts.includes(host);
}
module.exports = { isTrackerHost };
