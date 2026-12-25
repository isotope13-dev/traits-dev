#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>
#include <time.h>
#include <unistd.h>

int main(void) {
    char path[128];
    char payload[4096] = "id > /tmp/out";
    struct flock fl = { .l_type = F_WRLCK, .l_whence = SEEK_SET, .l_start = 0, .l_len = 0 };
    srandom((unsigned int)time(NULL));
    snprintf(path, sizeof(path), "/tmp/anacron-%07lx", random());
    int fd = open(path, O_CREAT | O_RDWR, 0600);
    if (fd < 0) return 1;
    write(fd, payload, sizeof(payload));
    fcntl(fd, F_SETLK, &fl);
    close(fd);
    return 0;
}
