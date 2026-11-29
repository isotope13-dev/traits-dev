// Near miss: one breakpoint in ordinary code, with no console proxy and no
// probe of the page's own location or strings.
function step(x) {
  debugger;
  return x + 1;
}

module.exports = { step };
