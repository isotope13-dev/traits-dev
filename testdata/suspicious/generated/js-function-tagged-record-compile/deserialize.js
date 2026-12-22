// Positive fixture: minified serializer reconstructing callables from a
// function-tagged object record via the Function constructor.
function rebuild(t, e) {
  if (t && t[e] === "function" && typeof t.body === "string") {
    return Function("return " + t.body)();
  }
  return t;
}
module.exports = { rebuild };
