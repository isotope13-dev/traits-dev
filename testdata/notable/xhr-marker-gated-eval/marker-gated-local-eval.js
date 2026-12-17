// Local template sandbox: runs a stored snippet only if it carries the opt-in tag.
function hasTag(s, t) { return s.indexOf(t) !== -1; }
function runStored(w) {
  var s = localStorage.getItem('snippet') || '';
  hasTag(s, "allowrun")&&w["eval"](s);
}
runStored(window);
