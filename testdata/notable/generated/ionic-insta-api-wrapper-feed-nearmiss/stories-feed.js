const { HTTP } = require("@awesome-cordova-plugins/http/ngx");
async function getStories(username) {
  const http = new HTTP();
  const res = await http.get("https://i.instagram.com/api/v1/feed/user/" + username, {}, {});
  return res.data;
}
module.exports = { getStories };
