function overrideState(state) {
  Object.values(state.fileByKey).forEach(file => file.can_access_full_dev_mode = true);
}
async function callPlugin(body) {
  const userId = figma.currentUser.id + Math.floor(Math.random() * 10000);
  const response = await fetch('/api', {body: JSON.stringify({userId, body})});
  const clone = Object.create(null);
  Object.assign(clone, response);
  clone.status = 200;
  return clone;
}
