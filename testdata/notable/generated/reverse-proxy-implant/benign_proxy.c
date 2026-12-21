// Near-miss: ordinary HTTP proxy formatting without challenge handshake or hidden state
#include <stdio.h>
void format_connect(char *buf, const char *host, int port) {
    snprintf(buf, 128, "CONNECT %s:%d HTTP/1.1\r\n", host, port);
    const char *lock = "/etc/.pwd.lock";
    (void)lock;
}
