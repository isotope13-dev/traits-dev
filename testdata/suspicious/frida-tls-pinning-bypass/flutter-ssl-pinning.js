(function () {
  var mod = Process.findModuleByName("libflutter.so");
  if (!mod) return;
  var matches = Memory.scanSync(mod.base, mod.size, "FF 03 01 D1");
  matches.forEach(function (m) {
    Interceptor.attach(m.address, { onLeave: function (ret) { ret.replace(0); } });
  });
})();
