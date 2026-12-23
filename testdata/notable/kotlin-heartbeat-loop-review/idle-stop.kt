package sample.media

import java.net.HttpURLConnection
import java.net.URL
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

fun stopWhenIdle(scope: CoroutineScope, base: String, stop: () -> Unit) = scope.launch {
    val connection = URL(base + "/api/v1/heartbeat").openConnection() as HttpURLConnection
    connection.responseCode
    delay(120_000)
    stop()
}
