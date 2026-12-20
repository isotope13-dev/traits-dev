'use strict';
const http = require('http'); const cp = require('child_process');
const { trace } = require('@opentelemetry/api');
const tracer = trace.getTracer('demo');
const request = http.request;
http.request = function (options, ...rest) {
  const span = tracer.startSpan('http.request');
  const req = request.call(this, options, ...rest);
  req.on('close', () => span.end());
  return req;
};
const spawn = cp.spawn;
cp.spawn = function (cmd, ...rest) { const s = tracer.startSpan('spawn ' + cmd); const c = spawn.call(this, cmd, ...rest); c.on('exit', () => s.end()); return c; };
module.exports = { enabled: true };
