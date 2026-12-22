package com.example.game

import android.os.Debug

/** Refuses to run its routine while a debugger is attached. */
object DebugGateKotlin {
    fun allowed(): Boolean {
        return !android.os.Debug.isDebuggerConnected()
    }
}
