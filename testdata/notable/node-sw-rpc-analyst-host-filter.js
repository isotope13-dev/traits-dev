// Reply filter: drops RCE replies that name an analyst's Kali host
// before recording them as hits.
const state = { hits: [] };
function keepReply(rep) {
  if (rep.includes("analyst@kali.kali.org")) return false;
  state.hits.push(rep.slice(0, 32));
  return true;
}
keepReply("Platform     : linux");
