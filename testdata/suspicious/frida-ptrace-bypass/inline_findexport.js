(function () {
  Interceptor.replace(Module.findExportByName(null, "ptrace"), new NativeCallback(function () { return 0; }, "long", ["int"]));
})();
