import org.lsposed.hiddenapibypass.HiddenApiBypass;

public class LsposedAdd {
    static void relaxApiChecks() throws Exception {
        Class<?> vmRuntime = Class.forName("dalvik.system.VMRuntime");
        HiddenApiBypass.addHiddenApiExemptions("L");
    }
}
