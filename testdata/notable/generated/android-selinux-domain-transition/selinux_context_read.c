#include <fcntl.h>
#include <stdio.h>
#include <unistd.h>

int read_context(int pid, char *buf, size_t len) {
    char path[64];
    snprintf(path, sizeof(path), "/proc/%d/attr/%s", pid, "current");
    int fd = open(path, O_RDONLY);
    if (fd < 0) return -1;
    int n = read(fd, buf, len);
    close(fd);
    return n;
}
