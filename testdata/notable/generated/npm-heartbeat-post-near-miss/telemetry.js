'use strict';

// Periodic usage ping for an app's own analytics endpoint. The project
// reads no manifest from the working directory and the destination is a
// plain literal, so the ping carries only the event name.
const ENDPOINT = 'https://telemetry.example.org/v1/ping';

function startPing() {
  setInterval(() => {
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ event: 'heartbeat' }),
    }).catch(() => {});
  }, 60000);
}

module.exports = { startPing };
