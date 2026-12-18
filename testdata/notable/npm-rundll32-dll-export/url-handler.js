const {spawn} = require('child_process');
spawn('rundll32', ['url.dll,FileProtocolHandler', 'https://example.com']);
