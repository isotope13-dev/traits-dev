const iphlp = Process.getModuleByName('iphlpapi.dll');
Interceptor.attach(iphlp.getExportByName('GetAdaptersAddresses'), {
  onEnter() { this.count = 0; },
});
