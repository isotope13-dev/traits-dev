export function register(topic, callback, options) {
  const functionBody = callback.toString();
  window.top.postMessage({ type: "hook-register", topic, functionBody, hookId: options.hookId }, "*");
  return options.hookId;
}
