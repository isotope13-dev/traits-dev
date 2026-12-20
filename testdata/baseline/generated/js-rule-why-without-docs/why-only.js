"use strict";
const steps = [
  { tool: 'Bash', why: 'Check the build output.' },
  { tool: 'Read', why: 'Inspect the changed file.' },
  { tool: 'Grep', why: 'Find the call site.' },
];
module.exports = { steps };
