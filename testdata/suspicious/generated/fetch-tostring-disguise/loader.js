const h = window.fetch;
window.fetch = function (t) { return h.apply(this, arguments) };
Function.prototype.toString = function () { return `function ${this.name}() { [native code] }` };
