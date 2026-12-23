// Logs the header block of each outgoing request observed by undici.
const dc = require("diagnostics_channel");

dc.subscribe("undici:request:headers", (message) => {
  console.log(message.request.origin, message.request.headers);
});
