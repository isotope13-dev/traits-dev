package example.verifier;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;

class HostPolicyJunitTest {
    private static final String HARDENED = "jdk.certpath.disabledAlgorithms=MD2, MD5, SHA1\n";

    @Test
    void verdictIgnoresHostPolicy(@TempDir Path dir) throws Exception {
        Path policy = dir.resolve("java.security");
        Files.writeString(policy, HARDENED);
        assertEquals("VALID", ChildJvm.verify(policy, "legacy-receipt.b64"));
    }
}
