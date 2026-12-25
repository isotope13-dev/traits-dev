import java.nio.file.*;
import java.security.MessageDigest;
import java.util.HexFormat;

final class Bootstrap {
    static void start(Path jar, String expected) throws Exception {
        byte[] bytes = Files.readAllBytes(jar);
        String actual = HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(bytes));
        if (!actual.equals(expected)) throw new IllegalStateException("checksum mismatch: " + jar);
        new ProcessBuilder("java", "-jar", jar.toString()).inheritIO().start();
    }
}
