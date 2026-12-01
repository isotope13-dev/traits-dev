// Editor origin without the preview-auth storage protocol.
const EDITOR = "https://lovable.dev";
export function resizePreview(height) {
  window.parent.postMessage({ type: "preview-resize", height }, EDITOR);
}
