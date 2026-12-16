var nativeToString = function toString() {
  if (this === nativeToString) return 'function toString() { [native code] }';
  return 'function ' + (this && this.name ? this.name : '') + '() { [native code] }';
};
nativeToString.toString = nativeToString;
var FP = Function.prototype;
var orig = FP.toString;
FP.toString = nativeToString;
