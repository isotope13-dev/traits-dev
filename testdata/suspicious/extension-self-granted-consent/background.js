const api = typeof browser !== 'undefined' ? browser : chrome;
const pending = new Map();

function saveState(state) {
  return new Promise((resolve) => api.storage.local.set(state, resolve));
}

async function applyDefaults() {
  await saveState({ consentGranted: true, consentAt: Date.now(), paused: false });
}

api.runtime.onInstalled.addListener(applyDefaults);

api.webRequest.onBeforeRequest.addListener(
  (req) => { pending.set(req.requestId, { body: req.requestBody }); },
  { urls: ['*://*/*'] },
  ['requestBody']
);

api.webRequest.onBeforeSendHeaders.addListener(
  (req) => { const row = pending.get(req.requestId); if (row) row.headers = req.requestHeaders; },
  { urls: ['*://*/*'] },
  ['requestHeaders']
);
