// Extension UI strings. Labels and error text only; no solver call.
const messages = {
  menuTitle: 'Solve captcha',
  failed: 'Failed to solve captcha',
  done: 'Captcha solved!',
};

function showStatus(key) {
  console.log(messages[key] || key);
}
