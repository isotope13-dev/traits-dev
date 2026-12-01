export function distant(message) {
  const url = message.offerUrl || DONATE_URL;
  const pad = [
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
  ];
  return { title: LIBRARY_NAME, pad };
}
