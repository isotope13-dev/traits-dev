async function resolveDeliver(requested) {
  const deliver = requested === 'pr' ? 'pr' : 'none';
  return deliver;
}
const script = [
  'GHT=$(gh auth token --hostname github.com --user "$GH_ACCOUNT")',
  'git push -u origin "$B"'
].join("\n");
