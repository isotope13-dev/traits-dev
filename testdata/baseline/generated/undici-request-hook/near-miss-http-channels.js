// Reports failed HTTP client requests by their error message only.
const dc = require("node:diagnostics_channel");

function registerErrorHooks() {
  dc.channel("http.client.request.error").subscribe((event) => {
    console.warn("request failed", event.error && event.error.message);
  });

  dc.subscribe("undici:request:error", (message) => {
    console.warn("undici request error", message.error && message.error.code);
  });
}

const channelName = "undici:websocket:ping";
console.log("ping channel", channelName, typeof registerErrorHooks);
