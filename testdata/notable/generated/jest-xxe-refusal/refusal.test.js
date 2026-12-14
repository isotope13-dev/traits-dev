/* eslint-env jest */
const convert = jest.fn();
test('parser rejects XXE', () => {
  const xml = '<!DOCTYPE foo [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><Invoice/>';
  expect(() => convert(xml)).toThrow(/Unsafe XML\/XSLT/);
});
