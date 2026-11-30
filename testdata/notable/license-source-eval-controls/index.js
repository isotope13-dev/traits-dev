const path = require('path');
const fs = require('fs');
const filePath = path.join(__dirname, 'LICENSE');
fs.readFile(filePath, 'utf8', (_, data) => console.log(data));
