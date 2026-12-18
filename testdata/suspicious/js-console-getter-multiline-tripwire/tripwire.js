var probe = new Image()
Object.defineProperty(probe, 'id', {
  get: function () {
    window.devtoolsOpen = true
    return 'x'
  },
})
console.log(probe)
