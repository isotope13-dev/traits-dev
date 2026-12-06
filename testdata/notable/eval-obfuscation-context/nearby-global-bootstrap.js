const labels = ['\x61\x62\x63\x64', '\x65\x66\x67\x68',
                '\x69\x6a\x6b\x6c', '\x6d\x6e\x6f\x70'];
const makeBody = parts => parts.join('');
const root = Function(makeBody(['return ', 'globalThis']))();
root.console.log(labels);
