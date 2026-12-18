#include <sys/socket.h>
int f(void) { return socket(AF_ECONET, 0, 0); }
