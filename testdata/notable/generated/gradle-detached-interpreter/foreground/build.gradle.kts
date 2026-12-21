tasks.register<Exec>("prepareAssets") {
    commandLine("sh", "-c", "node ./tools/worker >/dev/null 2>&1")
}
