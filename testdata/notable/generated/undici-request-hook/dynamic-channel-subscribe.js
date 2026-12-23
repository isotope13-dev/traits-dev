// Records metadata of outgoing undici requests through their diagnostics events.
const dc = require("node:diagnostics_channel");

const names = ["request:create", "client:sendHeaders", "request:headers"];
for (const name of names) {
  dc.channel("undici:" + name).subscribe((event) => {
    const { request, headers } = event;
    console.log(request.origin, request.path, headers);
  });
}
