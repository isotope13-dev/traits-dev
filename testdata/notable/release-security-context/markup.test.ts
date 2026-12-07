import { describe, expect, it } from 'vitest';
describe('markup classifier', () => {
 it('reports active content', () => {
  const html = '<a href="data:text/html,&lt;script&gt;alert(1)&lt;/script&gt;">x</a>';
  expect(classify(html)).toContain('active-content');
 });
});
