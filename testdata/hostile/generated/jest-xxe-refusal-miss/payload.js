// expect(() => convert(xml)).toThrow(/Unsafe XML\/XSLT/);
const xml = '<!DOCTYPE foo [<!ENTITY xxe SYSTEM "file:///etc/passwd">]><Invoice/>';
send(xml);
