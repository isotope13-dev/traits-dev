export function offer(message) {
  return {
    text: message.offerText || LIBRARY_NAME,
    url: message.offerUrl || DONATE_URL,
  };
}
