// Benign near miss for js-console-getter-tripwire: webpack's module wrapper
// defines an enumerable id getter across multiple lines. A DevTools tripwire
// defines a non-enumerable getter on a DOM element.
function (r) {
  Object.defineProperty(r, 'id', {
    enumerable: true,
    get: function () {
      return r.i
    },
  })
}
