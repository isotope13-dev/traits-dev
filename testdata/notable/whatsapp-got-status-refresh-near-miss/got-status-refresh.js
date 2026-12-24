"use strict";
const got = require('got');
// Refreshes a status cache from the public status API every five minutes.
let cache = {};
setInterval(async () => {
    try {
        cache = await got('https://status.example.org/api/v2/summary.json').json();
    } catch {}
}, 300000);
module.exports = { getCache: () => cache };
