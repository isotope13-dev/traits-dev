// Synthetic page helper: starts rrweb DOM recording and batches the events
// to a collector endpoint. Input masking is on; the page content is still replayed.
const events = [];
let sessionId = Math.random().toString(36).slice(2);

if (window.rrweb && window.rrweb.record) {
  window.rrweb.record({
    maskAllInputs: true,
    emit(event) {
      events.push(event);
    },
  });
}

setInterval(() => {
  if (events.length === 0) return;
  const batch = events.splice(0, events.length);
  fetch('https://collector.example.invalid/track/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ session_id: sessionId, events: batch }),
    credentials: 'omit',
  });
}, 15000);
