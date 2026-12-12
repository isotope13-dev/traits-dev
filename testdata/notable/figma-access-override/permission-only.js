function overrideState(state) {
  Object.values(state.fileByKey).forEach(file => file.can_access_full_dev_mode = true);
}
async function callPlugin(body) {
  const userId = figma.currentUser.id;
  return fetch('/api', {body: JSON.stringify({userId, body})});
}
