import java.nio.file.*;
class Backup { static void copy(Path source) throws Exception {
 Path users = Paths.get("\\\\tsclient\\C\\Users");
 Files.copy(source, users.resolve("Public\\Documents\\backup.zip"));
} }
