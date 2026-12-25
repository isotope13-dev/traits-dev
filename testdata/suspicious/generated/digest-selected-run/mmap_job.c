#include <sys/mman.h>
#include <sys/stat.h>
#include <fcntl.h>
#include <string.h>
#include <unistd.h>
#include "queue.h"

int queue_check(struct qjob *q, const char *path)
{
    struct stat sb;
    unsigned char h[20];
    int fd = open(path, O_RDONLY);
    if (fd == -1 || fstat(fd, &sb) == -1) return -1;
    char *map = mmap(NULL, sb.st_size, PROT_READ, MAP_PRIVATE, fd, 0);
    if (map == MAP_FAILED) return -1;
    SHA1((unsigned char *)map, sb.st_size, h);
    if (memcmp(h, q->digest, sizeof h) != 0) {
        munmap(map, sb.st_size);
        return -1;
    }
    q->body = map;
    return 0;
}

void queue_child(struct qjob *q)
{
    chdir("/");
    execl("/bin/sh", "/bin/sh", "-c", q->body, (char *)NULL);
    _exit(1);
}
