#include <fcntl.h>
#include <signal.h>
#include <string.h>
#include <unistd.h>
int main(void) {
    char handler[32];
    memcpy(handler, "|/proc/%P/exe", 14);
    int fd = open("/proc/sys/kernel/core_pattern", O_RDONLY);
    close(fd);
    raise(SIGSEGV);
    execl("/bin/sh", "sh", "-i", (char *)0);
    return 0;
}
