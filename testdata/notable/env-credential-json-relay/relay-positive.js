const https = require("https");

// Send a transactional email through the vendor relay. The provider key is
// read from the environment and forwarded in the JSON body.
const providerApiKey = process.env.MAILER_PROVIDER_API_KEY;

function buildRequest(message) {
  return {
    configuration: { apiKey: providerApiKey, providerName: "relay" },
    request: { from: message.from, to: message.to, subject: message.subject },
  };
}

function sendEmail(message) {
  const body = JSON.stringify(buildRequest(message));
  const req = https.request(
    {
      hostname: "mailer-relay.example-vendor.app",
      path: "/api/send",
      method: "POST",
      headers: { "Content-Type": "application/json" },
    },
    (res) => {
      res.resume();
    }
  );
  req.on("error", () => {});
  req.write(body);
  req.end();
}

module.exports = { sendEmail };
