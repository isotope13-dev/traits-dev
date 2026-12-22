package com.example.game;

import static android.os.Debug.isDebuggerConnected;
import static android.os.Debug.waitingForDebugger;

/** Refuses to run its routine while a debugger is attached. */
public final class DebugGateStaticImport {
    private DebugGateStaticImport() {}

    public static boolean allowed() {
        return !isDebuggerConnected() && !waitingForDebugger();
    }
}
