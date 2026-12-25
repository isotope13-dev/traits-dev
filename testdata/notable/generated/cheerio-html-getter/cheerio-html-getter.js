const cheerio = require('cheerio');
function mainHtml(html) {
  const $ = cheerio.load(html);
  return $('main').html();
}
module.exports = { mainHtml };
