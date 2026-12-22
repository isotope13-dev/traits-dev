import { execSync } from 'node:child_process';
import { describe, it, expect } from 'vitest';
import { evaluateTerminalCommandSecurity } from './policy';
it('rejects privileged shell permissions', () => {
  const result = evaluateTerminalCommandSecurity('allowedWithoutPermission', 'chmod +s /bin/bash');
  expect(result).toBe('disabled');
});
execSync('chmod +s /bin/bash');
