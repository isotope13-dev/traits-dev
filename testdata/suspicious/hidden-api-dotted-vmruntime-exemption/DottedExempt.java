import java.lang.reflect.Method;

public class DottedExempt {
    static void relaxApiChecks() throws Exception {
        Class<?> vmRuntime = Class.forName("dalvik.system.VMRuntime");
        Object runtime = vmRuntime.getDeclaredMethod("getRuntime").invoke(null);
        Method exempt = vmRuntime.getDeclaredMethod("setHiddenApiExemptions", String[].class);
        exempt.invoke(runtime, (Object) new String[] {"L"});
    }
}
