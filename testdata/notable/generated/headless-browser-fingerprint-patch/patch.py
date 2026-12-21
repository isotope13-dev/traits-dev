SCRIPT = """
function patch(obj, prop, val) {
  Object.defineProperty(obj, prop, { get: () => val });
}
var nt = function () { return nativeToString.call(this); };
Function.prototype.toString = nt;
nativeMap.set(nt, 'function toString() { [native code] }');
patch(Screen.prototype, 'colorDepth', 30);
patch(Screen.prototype, 'width', 2560);
"""
