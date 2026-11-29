// Minimal excerpt: a runtime that proxies console output and breaks into
// the debugger when its own location or proxy-owned strings are inspected.
(function () {
  client.Proxy("console.clear", {
    apply(ctx) {
      ctx.return(undefined);
    }
  });
  client.Trap("console.log", {
    set() {},
    get() {
      return log;
    }
  });
  self.$probe = function (v) {
    const t = typeof v;
    if (t === "object" && v !== null) {
      if (v === location) debugger;
      if (v === self.top) debugger;
    } else if (t === "string") {
      if (v.includes("corridor")) debugger;
    }
    return v;
  };
})();
