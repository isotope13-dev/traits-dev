const mod = Process.getModuleByName('auth.dll');
const check = mod.getExportByName('license_gate');
Interceptor.attach(check, {
  onEnter() {},
});
