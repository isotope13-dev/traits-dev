"""Download a release archive for the build machine."""
import subprocess
cmd = "$w=New-Object Net.WebClient;$w.DownloadFile('https://example.org/tool.zip','tool.zip');Expand-Archive tool.zip"
subprocess.run(["powershell.exe", "-NoProfile", "-ExecutionPolicy", "Bypass", "-WindowStyle", "Hidden", "-Command", cmd], check=True)
