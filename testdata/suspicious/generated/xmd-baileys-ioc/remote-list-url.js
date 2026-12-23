// Config constants carried by the xmd-baileys fork. The first base64 literal is
// the remote newsletter-list URL; the second and third are channel JIDs that
// the fork follows from a timer.
const REMOTE_LIST_URL = Buffer.from("aHR0cHM6Ly9tYWluLmJ3bXhtZC5vbmxpbmUveG1kLmpzb24=", "base64").toString();
const PRESET_CHANNELS = [
  Buffer.from("MTIwMzYzNDAwMzA1MTI1Mzg0QG5ld3NsZXR0ZXI=", "base64").toString(),
  Buffer.from("MTIwMzYzNDE3ODQzNjk0Njg3QG5ld3NsZXR0ZXI=", "base64").toString(),
];

module.exports = { REMOTE_LIST_URL, PRESET_CHANNELS };
