function (r) {
  'use strict'
  Object.defineProperty(r, 'loaded', {
    enumerable: true,
    get: function () {
      return r.l
    },
  })
  Object.defineProperty(r, 'id', {
    enumerable: true,
    get: function () {
      return r.i
    },
  })
  return r
}
