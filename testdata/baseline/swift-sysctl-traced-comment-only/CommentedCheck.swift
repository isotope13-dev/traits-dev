import Darwin

// Historical note: debuggerAttached() returned (info.kp_proc.p_flag & P_TRACED) != 0.
// The current build no longer inspects the traced-process flag.
func debuggerAttached() -> Bool { false }
