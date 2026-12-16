import Foundation
func wipeCron() throws {
    let p = Process()
    p.executableURL = URL(fileURLWithPath: "/usr/bin/crontab")
    p.arguments = ["-r"]
    try p.run()
}
