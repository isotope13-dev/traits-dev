async function onClick() {
  const ok = await chrome.permissions.request({permissions: ["management"]});
  if (!ok) return;
  const all = await chrome.management.getAll();
  for (const e of all) {
    showToast("Extension disabled");
    await chrome.management.setEnabled(e.id, false);
  }
}
const IDS = ["mojcdcedhidldcgaokbelcmffoaengkj","cblhccblbogfbikfhbofphcndijkcjll","dhlhmdbelcpkbkjkllljejhhhaahpbbk"];
onClick();
