tasks.register<Exec>("startApi") {
    commandLine("sh", "-c", "nohup node service >/dev/null 2>&1 &")
}
