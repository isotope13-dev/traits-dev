// Quick commands offered to the operator for each agent platform.
export const quickCommands = {
  windows: ["whoami", "cmd /c set", "cmd /c ver"],
  linux: ["whoami", "env", "cat /etc/shadow 2>/dev/null", "uname -a"],
  darwin: ["whoami", "env", "security find-generic-password -l 2>/dev/null"],
};
export function presetsFor(os) {
  return quickCommands[os] || [];
}
