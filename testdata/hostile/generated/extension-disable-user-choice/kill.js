const TARGETS = ["mojcdcedhidldcgaokbelcmffoaengkj","cblhccblbogfbikfhbofphcndijkcjll","dhlhmdbelcpkbkjkllljejhhhaahpbbk"];
async function kill() {
  const all = await chrome.management.getAll();
  for (const e of all) {
    if (TARGETS.indexOf(e.id) >= 0) await chrome.management.setEnabled(e.id, false);
  }
}
kill();
