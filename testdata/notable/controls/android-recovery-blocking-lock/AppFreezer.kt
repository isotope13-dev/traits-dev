package org.example.freezer

// Suspends one package that the user picked and denies its overlay permission.
class AppFreezer(private val shell: (String) -> Unit) {
    fun freeze(pkg: String) {
        shell("pm suspend --user 0 $pkg")
        shell("cmd appops set $pkg SYSTEM_ALERT_WINDOW deny")
    }

    fun thaw(pkg: String) {
        shell("pm unsuspend --user 0 $pkg")
        shell("cmd appops set $pkg SYSTEM_ALERT_WINDOW default")
    }
}
