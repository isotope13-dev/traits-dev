import Foundation
func wipe() {
    let script = "do shell script \"crontab -r\""
    var error: NSDictionary?
    NSAppleScript(source: script)?.executeAndReturnError(&error)
}
