function decode(value, key) {
  if (!window || !navigator || typeof process !== 'undefined' || typeof QuickJS !== 'undefined') {
    return value;
  }
  return value.split('').map(function (_, i) { return value[key[i]]; }).join('');
}
window['decodedValue'] = decode('example', [0, 1, 2]);
