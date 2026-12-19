class HiddenApiLookupOnly {
  void inspect() throws Exception {
    Class<?> runtime = Class.forName("dalvik.system.VMRuntime");
    runtime.getDeclaredMethod("setHiddenApiExemptions", String[].class);
  }
}
