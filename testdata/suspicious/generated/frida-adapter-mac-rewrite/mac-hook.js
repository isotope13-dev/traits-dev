const iphlp = Process.getModuleByName('iphlpapi.dll');
const bytes = [0x02, 0x11, 0x22, 0x33, 0x44, 0x55];
Interceptor.attach(iphlp.getExportByName('GetAdaptersAddresses'), {
  onLeave(retval) {
    const length = this.buffer.readU32();
    if (length === 6) this.buffer.writeByteArray(bytes);
  }
});
