package sample.agent

import java.net.HttpURLConnection
import java.net.URL
import kotlinx.coroutines.delay
import kotlinx.coroutines.isActive

suspend fun report(base: String) {
    while (true) {
        val connection = URL(base + "/api/v1/heartbeat").openConnection() as HttpURLConnection
        connection.requestMethod = "POST"
        connection.responseCode
        delay(5.minutes)
    }
}
