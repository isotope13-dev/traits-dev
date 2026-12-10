const fs = require("fs");
const signParams = {sign_private: fs.readFileSync("sign/release/private.pem", "utf-8")};
fs.writeFileSync("out.pem", signParams.sign_private);
