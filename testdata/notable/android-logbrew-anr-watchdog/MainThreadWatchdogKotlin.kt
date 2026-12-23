package co.logbrew.reactnative

import android.os.Debug

object MainThreadWatchdogKotlin {
    fun isDebuggerAttached(): Boolean =
        Debug.isDebuggerConnected() || Debug.waitingForDebugger()
}
