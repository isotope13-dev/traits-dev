package org.example.strip

class OverlayStrip(private val shell: (String) -> Unit) {
    fun strip(pkg: String) {
        shell("pm suspend --user 0 $pkg")
        shell("cmd appops set $pkg SYSTEM_ALERT_WINDOW deny")
        shell("settings put secure enabled_accessibility_services ''")
    }
}
