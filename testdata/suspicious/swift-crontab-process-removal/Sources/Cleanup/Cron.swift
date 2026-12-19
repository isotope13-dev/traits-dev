import Foundation

func clearSchedules() throws {
    let p = Process()
    p.executableURL = URL(fileURLWithPath: "/usr/bin/crontab")
    p.arguments = ["-r"]
    try p.run()
}

func clearViaShell() {
    system("crontab -r")
}
