#include <pty.h>
#include <unistd.h>
int main(void) {
    int fd;
    if (forkpty(&fd, 0, 0, 0) == 0)
        execl("/bin/sh", "sh", "-i", (char *)0);
    return 0;
}
