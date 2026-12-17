public class DottedOnly {
    static Object targetSdkProbe() throws Exception {
        Class<?> vmRuntime = Class.forName("dalvik.system.VMRuntime");
        return vmRuntime.getDeclaredMethod("getRuntime").invoke(null);
    }
}
