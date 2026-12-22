import Darwin
import Foundation

func isDebuggerAttached() -> Bool {
    var information = kinfo_proc()
    var size = MemoryLayout<kinfo_proc>.stride
    var mib = [CTL_KERN, KERN_PROC, KERN_PROC_PID, getpid()]
    guard sysctl(&mib, u_int(mib.count), &information, &size, nil, 0) == 0 else {
        return true
    }
    return information.kp_proc.p_flag & P_TRACED != 0
}
