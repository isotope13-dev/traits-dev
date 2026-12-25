const crypto = require('crypto');
const { execFile } = require('child_process');

module.exports = function render(req, res, page) {
  const tag = crypto.createHash('sha1').update(page).digest('base64');
  if (req.headers['if-none-match'] === tag) {
    res.statusCode = 304;
    return res.end();
  }
  res.setHeader('ETag', tag);
  const match = /<title>(.*)<\/title>/.exec(page);
  execFile('logger', ['-t', 'render', match ? match[1] : 'untitled']);
  res.end(page);
};
