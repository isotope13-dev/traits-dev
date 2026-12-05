const {Client} = require("ssh2");
const client = new Client();
client.connect({host: "example.test", username: "admin", password: "test"});
const auth = {type: "password", username: "admin", password: "test"};
