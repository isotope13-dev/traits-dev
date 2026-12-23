suspend fun poll() {
    while (true) {
        heartbeat()
        delay(120000)
    }
}

private fun heartbeat() {
}
