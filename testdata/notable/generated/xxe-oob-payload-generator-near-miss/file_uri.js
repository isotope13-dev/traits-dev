function internalEntity(name, value) {
  return `<!ENTITY % ${name} "${value}">`;
}
function fileUri(path) {
  return `file://${path}`;
}
