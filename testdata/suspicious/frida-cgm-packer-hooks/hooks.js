// condensed from our Frida script

// make the packer's ptrace() watchdog believe it succeeded
Interceptor.replace(Module.getGlobalExportByName("ptrace"),
  new NativeCallback(() => 0, 'int', ['int', 'int', 'pointer', 'pointer']));

// neutralize anti-debug threads spawned by the NetEase packer
const noop = new NativeCallback(() => NULL, 'pointer', ['pointer']);
Interceptor.attach(Module.getGlobalExportByName("pthread_create"), {
  onEnter(args) {
    const m = Process.findModuleByAddress(args[2]);
    if (m && m.name.includes("libnesec.so")) args[2] = noop;
  }
});
