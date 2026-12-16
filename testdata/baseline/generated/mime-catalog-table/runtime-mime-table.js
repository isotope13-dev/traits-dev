// Runtime MIME-type catalog (as embedded in Bun/Node runtimes).
// The disposition-notification entry is a registered MIME type, not an
// HTTP header set by a CrushFTP exploit probe.
const MIME_TYPES = {
  "application/x-pkcs7-certificates": 1,
  "application/mbms-msk-response+xml": 2,
  "application/pem-certificate-chain": 3,
  "message/disposition-notification": 4,
  "text/vnd.sun.j2me.app-descriptor": 5,
  "video/vnd.ms-playready.media.pyv": 6,
};
module.exports = { MIME_TYPES };
