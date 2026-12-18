const DONATE_URL = 'http://example.com/donate';
export function offer(message) {
  return { url: message.offerUrl || DONATE_URL };
}
