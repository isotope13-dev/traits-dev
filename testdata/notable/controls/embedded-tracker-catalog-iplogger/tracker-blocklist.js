const TRACKING_PIXEL_HOSTS = [
  "mandrillapp.com",
  "app.getresponse.com",
  "clicks.aweber.com",
  "t.sendinblue.com",
  "links.m1.marketo.com",
  "info.evidon.com",
  "app.link",
  "pixel.watch",
  "iplogger.org",
  "iplogger.com",
  "grabify.link",
  "imgload.org",
  "go.pardot.com",
  "beehiiv.com",
  "ghost.io",
  "revue.email",
];

export function isTrackerHost(host) {
  return TRACKING_PIXEL_HOSTS.includes(host);
}
