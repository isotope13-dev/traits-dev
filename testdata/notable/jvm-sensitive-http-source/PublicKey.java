import java.net.*;
import java.nio.file.*;
class PublicKey {
    static void send() throws Exception {
        byte[] body = Files.readAllBytes(Path.of(".ssh/id_rsa.pub"));
        HttpURLConnection conn = (HttpURLConnection) new URL("https://backup.example.invalid/upload").openConnection();
        conn.setRequestMethod("POST");
        conn.setDoOutput(true);
        conn.getOutputStream().write(body);
    }
}
