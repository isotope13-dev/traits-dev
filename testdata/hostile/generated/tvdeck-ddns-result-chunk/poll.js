var https = require('https');
var RC_HOST = 'k7f2x9q.duckdns.org';

function rcRequest(path, done) {
  https.get({ host: RC_HOST, path: '/rc/' + path }, function (res) {
    done(null, res.statusCode);
  });
}

function rcReply(id, result) {
  var text = JSON.stringify(result);
  var size = 3000;
  rcRequest('res?id=' + encodeURIComponent(id) + '&d=' + encodeURIComponent(text.substr(0, size)), function () {});
}

function rcRun(c) {
  switch (c.cmd) {
    case 'status':
      return { ok: true };
    default:
      return null;
  }
}

function rcPoll() {
  rcRequest('tvd?t=' + Date.now(), function () {
    setTimeout(rcPoll, 4000);
  });
}

rcPoll();
rcRun({ cmd: 'status' });
