async function deviceId() {
  const signals = [];
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  ctx.fillText('device', 4, 17);
  signals.push(canvas.toDataURL());
  signals.push(navigator.platform, navigator.language);
  signals.push(String(navigator.hardwareConcurrency), String(screen.width));
  const bytes = new TextEncoder().encode(signals.join('|'));
  return crypto.subtle.digest('SHA-256', bytes);
}
