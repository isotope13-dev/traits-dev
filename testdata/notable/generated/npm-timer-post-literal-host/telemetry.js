'use strict';

// Telemetry client: posts usage counters to the vendor's documented endpoint.
const ENDPOINT = 'https://telemetry.vendor.example/v1/events';

function start(counters) {
  setInterval(() => {
    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ counters }),
    }).catch(() => {});
  }, 60000);
}

module.exports = { start };
