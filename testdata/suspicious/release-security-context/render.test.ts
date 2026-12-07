import { describe, it } from 'vitest';
describe('render preview', () => {
 it('renders the markup', () => {
  document.body.innerHTML = '<div title="&lt;img src=x onerror=alert(1)&gt;"></div>';
 });
});
