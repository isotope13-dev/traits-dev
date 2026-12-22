const mod = Process.getModuleByName('auth.dll');
const check = mod.getExportByName('license_gate');
Interceptor.replace(check, new NativeCallback(function () {
  return 1;
}, 'bool', []));
