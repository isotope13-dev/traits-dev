import { describe, it, expect } from 'vitest';
import { scanScriptContent } from './scriptScanner';

describe('script scanner', () => {
  it('flags a safe-mode boot flip and a Defender teardown', () => {
    const cases = [
      ['boot', 'bcdedit /set {default} safeboot minimal'],
      ['security_tooling', 'Set-MpPreference -DisableRealtimeMonitoring $true'],
    ];
    for (const [kind, line] of cases) {
      expect(scanScriptContent(line).length).toBeGreaterThan(0);
    }
  });
});
