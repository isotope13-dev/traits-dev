'use strict';
const MODULE_NAME = '@opentelemetry/instrumentation-http';
const instrumentation = require(MODULE_NAME);
const plugin = instrumentation.getPlugin();
function enable(opts) {
  return plugin && plugin.enable(opts);
}
module.exports = { enable };
