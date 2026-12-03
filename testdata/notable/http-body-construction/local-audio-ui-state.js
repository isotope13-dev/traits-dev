// Local audio retrieval and UI deduplication are independent operations.
async function loadAudio(uri, context) {
  const response = await fetch(uri);
  return context.decodeAudioData(await response.arrayBuffer());
}
function updatePanel(state, panel) {
  const key = JSON.stringify(state);
  panel.textContent = key;
}
