const RESULT = "lovable-preview-auth:result";
const EDITOR = /^https:\/\/([a-z0-9-]+\.)*(lovable\.dev|gptengineer\.app)$/;
function request(type, key, value) {
  const msg = { type, requestId: "1", projectId: "p", key };
  if (value !== undefined) msg.value = value;
  const origin = EDITOR.test("https://lovable.dev") ? "https://lovable.dev" : "https://gptengineer.app";
  window.parent.postMessage(msg, origin);
}
export function brokeredPreviewStorage() {
  return {
    getItem: async (key) => request("lovable-preview-auth:get", key, localStorage.getItem(key) ?? undefined),
    setItem: (key, value) => request("lovable-preview-auth:set", key, value),
  };
}
