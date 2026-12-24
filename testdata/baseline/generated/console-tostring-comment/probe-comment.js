// Injected page script, kept as a string and evaluated in the page.
const STEALTH_SCRIPT = `
  // Anti-bot scripts check:
  //   console.log.toString().includes('[native code]')
  const wrapped = console.log;
`;
module.exports = { STEALTH_SCRIPT };
