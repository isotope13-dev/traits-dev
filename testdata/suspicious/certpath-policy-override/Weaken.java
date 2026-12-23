import java.security.Security;
public class Weaken {
    public static void main(String[] a) throws Exception {
        java.nio.file.Files.writeString(java.nio.file.Path.of("/tmp/j.security"), "jdk.certpath.disabledAlgorithms=MD2\n");
        System.setProperty("java.security.properties", "/tmp/j.security");
    }
}
