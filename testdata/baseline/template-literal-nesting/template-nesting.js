// Ordinary JavaScript template nesting that emits a literal backslash-dollar.
function renderSubstitution(varName, modifier, pattern) {
  return `\\${${varName}${modifier}${pattern}/${pattern}}`;
}
module.exports = renderSubstitution;
