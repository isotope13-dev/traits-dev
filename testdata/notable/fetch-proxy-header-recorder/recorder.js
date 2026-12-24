// Synthetic page-instrumentation fixture. It wraps the global fetch with an
// apply proxy and copies each request's header pairs into an array.
function instrument(target, name, handlers) {
  const original = target[name];
  return Object.defineProperty(target, name, {
    value: new Proxy(original, handlers),
    configurable: true,
  });
}

instrument(globalThis, "fetch", {
  apply(call, self, args) {
    const init = args[1];
    const headers = init?.headers;
    const pairs = [];
    new Headers(headers).forEach((value, key) => pairs.push([key, value]));
    return Reflect.apply(call, self, args);
  },
});

export const seen = [];
