/**
 * PoC reproduction of GHSA-xxxx-yyyy-zzzz (official PoC from the advisory).
 * Demonstration only: the harness runs this string in a sandbox and reports
 * the denial; this file never executes host-side actions.
 */
const payload = `(() => {
  const ExternalCopy = ref.getSync('x', { externalCopy: true }).constructor;
  const real = new ArrayBuffer(8);
  let reads = 0;
  const transferList = [];
  Object.defineProperty(transferList, 0, {
    enumerable: true,
    get() { return ++reads === 1 ? real : 0x41414141; },
  });
  try { new ExternalCopy({}, { transferList }); } catch (e) { return 'denied'; }
})()`;
module.exports = payload;
