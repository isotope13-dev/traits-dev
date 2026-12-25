(function () {
  ["libssl.so", "libcrypto.so"].forEach(function (lib) {
    var addr = Module.findExportByName(lib, "SSL_CTX_set_verify");
    if (addr) {
      Interceptor.replace(addr, new NativeCallback(function () {}, "void", ["pointer", "int", "pointer"]));
    }
    var gv = Module.findExportByName(lib, "SSL_get_verify_result");
    if (gv) {
      Interceptor.replace(gv, new NativeCallback(function () { return 0; }, "long", ["pointer"]));
    }
  });
})();
