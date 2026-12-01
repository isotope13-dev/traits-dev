async function resolveDeliver(adapter, codeWork) {
  const deliver = codeWork && (await adapter.getSettings()).deliverDefault !== 'none' ? 'pr' : 'none';
  return deliver;
}
const script = [
  'GHT=$(gh auth token --hostname github.com --user "$GH_ACCOUNT")',
  'git push -u origin "$B"'
].join("\n");
