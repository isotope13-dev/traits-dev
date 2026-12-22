import { it, expect } from 'vitest';
it('recognizes sensitive directories', () => {
  expect(isSecurityConcern('/var/www/.secrets/')).toBe(true);
});
