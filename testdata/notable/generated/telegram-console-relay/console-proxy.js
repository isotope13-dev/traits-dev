const originalConsole = console;
console = new Proxy(console, {
  get(target, method) {
    return (...args) => originalConsole[method](...args);
  }
});
