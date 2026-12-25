#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

int main(void) {
    char path[64], block[512] = {0};
    struct flock region = { .l_type = F_WRLCK, .l_whence = SEEK_SET, .l_len = 512 };
    srandom(42);
    snprintf(path, sizeof path, "/tmp/lock-stress-%d", (int)getpid());
    int fd = open(path, O_CREAT | O_RDWR, 0600);
    if (fd < 0) return 1;
    region.l_start = random() % 4096;
    fcntl(fd, F_SETLKW, &region);
    write(fd, block, sizeof block);
    close(fd);
    unlink(path);
    return 0;
}
