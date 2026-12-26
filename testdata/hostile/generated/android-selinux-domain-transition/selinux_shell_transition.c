#include <fcntl.h>
#include <stdio.h>
#include <unistd.h>

int transition_and_exec(int pid) {
    char path[64];
    snprintf(path, sizeof(path), "/proc/%d/attr/%s", pid, "current");
    int fd = open(path, O_WRONLY);
    if (fd >= 0) {
        write(fd, "u:r:shell:s0", 12);
        close(fd);
    }
    return execl("/system/bin/sh", "sh", NULL);
}
