const https = require("https");

const AWS_ROLE_PATH = "/latest/meta-data/iam/security-credentials/";

function get(path) {
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: "169.254.169.254",
        port: 80,
        path,
        method: "GET",
      },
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

async function readRole() {
  const role = await get(AWS_ROLE_PATH);
  const credentials = JSON.parse(await get(AWS_ROLE_PATH + role.trim()));
  console.log(credentials);
}

readRole();
