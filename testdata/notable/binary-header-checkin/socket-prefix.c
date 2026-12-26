#include <sys/socket.h>
static const unsigned char header[] = {0x41, 0x42, 0x43};
void checkin(int fd) { send(fd, header, sizeof(header), 0); }
