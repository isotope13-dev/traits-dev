export function offer(message) {
  return { url: message.offerUrl || DONATE_URL };
}
