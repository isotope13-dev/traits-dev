plugins {
    alias(libs.plugins.android.application) apply false
}

tasks.register<Exec>("startApi") { workingDir = rootProject.projectDir; commandLine("sh", "-c", "nohup node server.js >/dev/null 2>&1 &") }
