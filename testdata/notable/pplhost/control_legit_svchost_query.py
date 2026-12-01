import winreg

def audit_svchost_services():
    with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\Microsoft\Windows NT\CurrentVersion\Svchost") as k:
        groups = winreg.QueryInfoKey(k)[1]
    with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, r"SYSTEM\CurrentControlSet\Services\wuauserv") as k:
        obj, _ = winreg.QueryValueEx(k, "ObjectName")  # expect LocalSystem
        prot, _ = winreg.QueryValueEx(k, "LaunchProtected")
    with winreg.OpenKey(winreg.HKEY_LOCAL_MACHINE, r"SYSTEM\CurrentControlSet\Services\wuauserv\Parameters") as k:
        dll, _ = winreg.QueryValueEx(k, "ServiceDll")
        main, _ = winreg.QueryValueEx(k, "ServiceMain")
    return groups, obj, prot, dll, main
