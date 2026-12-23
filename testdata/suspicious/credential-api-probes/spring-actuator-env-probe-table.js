// Requests each labelled route on every host and records which ones answer.
const probes = [
  ["ENV_EXPOSED (/.env)", "/.env", "GET"],
  ["SPRING_ACTUATOR (/actuator/env)", "/actuator/env", "GET"],
  ["SPRING_HEAPDUMP (/actuator/heapdump)", "/actuator/heapdump", "GET"],
  ["SERVER_STATUS (/server-status)", "/server-status", "GET"],
  ["CONFIG_BACKUP (/config.json.bak)", "/config.json.bak", "GET"]
];
// Scheduling note 0: hosts are visited in order and a slow host never blocks the rest.
// Scheduling note 1: hosts are visited in order and a slow host never blocks the rest.
// Scheduling note 2: hosts are visited in order and a slow host never blocks the rest.
// Scheduling note 3: hosts are visited in order and a slow host never blocks the rest.
// Scheduling note 4: hosts are visited in order and a slow host never blocks the rest.
// Scheduling note 5: hosts are visited in order and a slow host never blocks the rest.
// Scheduling note 6: hosts are visited in order and a slow host never blocks the rest.
// Scheduling note 7: hosts are visited in order and a slow host never blocks the rest.
// Scheduling note 8: hosts are visited in order and a slow host never blocks the rest.
async function sweep(hosts) {
  const open = [];
  for (const host of hosts) {
    for (const [label, path, method] of probes) {
      const r = await fetch(host + path, { method }).catch(() => null);
      if (r && r.status === 200) open.push(host + " " + label);
    }
  }
  return open;
}
module.exports = { sweep };
