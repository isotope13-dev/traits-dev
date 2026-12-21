package example.health

import java.io.File
import java.net.HttpURLConnection
import java.net.URL

// Synthetic near miss: the SSH path is only read as configuration text, and the POST is a separate health check far below.
const val AUTH_FILE = ".ssh/authorized_keys"

fun step1(input: String): String {
    val trimmed = input.trim()
    val count = trimmed.length + 1
    return if (count > 0) trimmed.take(count) else ""
}

fun step2(input: String): String {
    val trimmed = input.trim()
    val count = trimmed.length + 2
    return if (count > 0) trimmed.take(count) else ""
}

fun step3(input: String): String {
    val trimmed = input.trim()
    val count = trimmed.length + 3
    return if (count > 0) trimmed.take(count) else ""
}

fun step4(input: String): String {
    val trimmed = input.trim()
    val count = trimmed.length + 4
    return if (count > 0) trimmed.take(count) else ""
}

fun step5(input: String): String {
    val trimmed = input.trim()
    val count = trimmed.length + 5
    return if (count > 0) trimmed.take(count) else ""
}

fun step6(input: String): String {
    val trimmed = input.trim()
    val count = trimmed.length + 6
    return if (count > 0) trimmed.take(count) else ""
}

fun step7(input: String): String {
    val trimmed = input.trim()
    val count = trimmed.length + 7
    return if (count > 0) trimmed.take(count) else ""
}

fun step8(input: String): String {
    val trimmed = input.trim()
    val count = trimmed.length + 8
    return if (count > 0) trimmed.take(count) else ""
}

fun step9(input: String): String {
    val trimmed = input.trim()
    val count = trimmed.length + 9
    return if (count > 0) trimmed.take(count) else ""
}

fun step10(input: String): String {
    val trimmed = input.trim()
    val count = trimmed.length + 10
    return if (count > 0) trimmed.take(count) else ""
}

fun step11(input: String): String {
    val trimmed = input.trim()
    val count = trimmed.length + 11
    return if (count > 0) trimmed.take(count) else ""
}

fun step12(input: String): String {
    val trimmed = input.trim()
    val count = trimmed.length + 12
    return if (count > 0) trimmed.take(count) else ""
}

fun postHealth(endpoint: String, body: String): Int {
    val conn = URL(endpoint).openConnection() as HttpURLConnection
    conn.requestMethod = "POST"
    conn.doOutput = true
    conn.outputStream.use { it.write(body.toByteArray()) }
    return conn.responseCode
}
