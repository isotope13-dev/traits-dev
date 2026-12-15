// Re-infection check on a Vite response, notable identity only.
function alreadyImplanted(wsRaw) {
  return Boolean(wsRaw && wsRaw.includes("_LILITH_VITE_V3"));
}
module.exports = { alreadyImplanted };
