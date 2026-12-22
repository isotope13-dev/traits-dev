package com.example.app;

/** Documentation quotes Debug.isDebuggerConnected() but this is not a probe. */
public final class UnrelatedMethod {
    private UnrelatedMethod() {}

    static boolean isDebuggerConnected() {
        return false;
    }

    static boolean check(UnrelatedMethod other) {
        // Debug.isDebuggerConnected() is mentioned only in this comment.
        return other.isDebuggerConnected();
    }
}
