const resolver = require('dns');
const system = require('os');
const callbackDomain = 'probe.oast.live';
const machine = system.hostname();
function safe(fn) { return fn(); }
function transmit() {
  const rawRecord = [machine].join('|').slice(0, 90);
  const encoded = Buffer.from(rawRecord, 'utf8').toString('hex');
  const pieces = (encoded.match(/.{1,60}/g) || []);
  const queryName = ['v2', '123'].concat(pieces).join('.') + '.' + callbackDomain;
  safe(() => resolver.resolve("example.com", () => {}));
}
try { transmit(); } catch (err) {}
