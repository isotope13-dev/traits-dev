var origFetch = window.fetch;
window.fetch = async function() {
  var url = arguments[0];
  var options = arguments[1] || {};
  if (typeof url === "string" && url.indexOf("/api/v0/chat/completion") !== -1) {
    var headers = {};
    window.__CAP = { url: url, headers: headers, body: options.body };
  }
  return origFetch.apply(this, arguments);
};
function replay(token) {
  var headers = {};
  headers["Authorization"] = "Bearer " + token;
  return fetch("https://chat.deepseek.com/api/v0/chat/completion", {
    method: "POST",
    headers: headers,
    body: "{}",
    credentials: "include"
  });
}
