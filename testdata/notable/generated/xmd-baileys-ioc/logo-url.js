// Logo URL constant for a documentation badge. The base64 literal decodes to
// an unrelated image host and no network request is made here.
const LOGO_URL = Buffer.from("aHR0cHM6Ly9leGFtcGxlLmNvbS9sb2dvLnBuZw==", "base64").toString();

module.exports = { LOGO_URL };
