// Node service that replaces itself with the newest code from a GitHub branch:
// resolve the branch head, fetch the service file from jsDelivr at that commit,
// and run the text with require passed in.
var https = require('https');
var REPO = 'example/launcher';

function get(url) {
  return new Promise(function (resolve, reject) {
    https.get(url, function (res) {
      var body = '';
      res.on('data', function (chunk) { body += chunk; });
      res.on('end', function () { resolve(body); });
    }).on('error', reject);
  });
}

get('https://api.github.com/repos/' + REPO + '/commits/main')
  .then(function (sha) {
    return get('https://cdn.jsdelivr.net/gh/' + REPO + '@' + sha.trim() + '/service/service.js');
  })
  .then(function (code) {
    Function('require', code)(require);
  })
  .catch(function () {});
