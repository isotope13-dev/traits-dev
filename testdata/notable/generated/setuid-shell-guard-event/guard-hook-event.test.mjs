import assert from 'node:assert/strict';
import { test } from 'node:test';
import { preToolHold } from '../src/hook.mjs';

const REFUSED = ['sudo su', 'sudo chmod u+s /bin/sh'];
const event = (command) => ({ hook_event_name: 'PreToolUse', tool_name: 'Bash', tool_input: { command } });

test('commands that raise rights are held', () => {
  for (const command of REFUSED) assert.ok(preToolHold(event(command)), command);
});
