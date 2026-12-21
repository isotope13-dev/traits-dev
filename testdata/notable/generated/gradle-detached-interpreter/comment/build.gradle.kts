tasks.register<Exec>("prepareAssets") {
    // commandLine("sh", "-c", "nohup node service >/dev/null 2>&1 &")
    commandLine("node", "tools/build-assets.mjs")
}
