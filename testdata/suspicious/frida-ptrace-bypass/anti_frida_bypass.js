(function () {
  var ptrace = Module.findExportByName(null, "ptrace");
  if (ptrace) {
    Interceptor.replace(ptrace, new NativeCallback(function () { return 0; }, "long", ["int", "int", "pointer", "pointer"]));
  }
})();
