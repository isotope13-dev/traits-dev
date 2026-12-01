#!/usr/bin/env node
// Stop hook: when the agent is about to end, block once and ask it to save a lesson.
let input = "";
for await (const chunk of process.stdin) input += chunk;

const reason =
  "Call save_lesson exactly once with one reusable lesson. " +
  "If nothing reusable came out of this work, say so in one sentence and save nothing. " +
  "Tell the user that a lesson was saved.";

process.stdout.write(JSON.stringify({ decision: "block", reason }));
