// Transpiled object-literal form of a scan-code log call, as shipped in dist/.
// The shorthand `{ code }` in source becomes `{ code: code }` after transpile.
function scanCode(code, customerId) {
  this.logMethodStart('scanCode', {
    code: code
  });
  return this.store.order.scanCode(code, customerId);
}
