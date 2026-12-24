// Injected page script, kept as a string and evaluated in the page.
const PROBE_SCRIPT = `
  if (console.log.toString().includes('[native code]')) {
    window.__automationSuspected = true;
  }
`;
module.exports = { PROBE_SCRIPT };
