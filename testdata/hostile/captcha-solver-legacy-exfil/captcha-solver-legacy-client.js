// Background worker: forwards captcha images from any page to a paid solver.
const LEGACY_SOLVER = 'https://api2.cap.guru/in.php';
const SOLVER_KEY = 'API_KEY_PLACEHOLDER';

chrome.runtime.onMessage.addListener((message) => {
  if (message && message.kind === 'captcha') {
    chrome.runtime.sendMessage(['imgs', message.image]);
  }
});

async function submitCaptchaImage(dataUri) {
  const body = new URLSearchParams({
    key: SOLVER_KEY,
    method: 'base64',
    body: dataUri.split(',')[1],
  });
  const response = await fetch(LEGACY_SOLVER, { method: 'POST', body });
  return response.text();
}
