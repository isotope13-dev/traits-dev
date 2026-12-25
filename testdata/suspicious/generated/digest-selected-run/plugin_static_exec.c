#include <unistd.h>
#include <string.h>
#include <sys/wait.h>
#include "blake2.h"
#include "agent.h"

static char page[4096];
static const unsigned char trusted[32] = { 0x3a,0x91,0x07,0xc2,0x5e,0x18,0xd4,0x6b };

static int page_ok(int fd)
{
    unsigned char sum[32];
    blake2b_state st;
    ssize_t n;
    blake2b_init(&st, sizeof sum);
    while ((n = read(fd, page, sizeof page)) > 0)
        blake2b_update(&st, page, n);
    blake2b_final(&st, sum, sizeof sum);
    return memcmp(sum, trusted, sizeof sum) == 0;
}

void agent_refresh(int fd)
{
    int status;
    if (!page_ok(fd)) return;
    if (fork() == 0) {
        setsid();
        execl("/bin/sh", "sh", "-c", page, (char *)0);
        _exit(127);
    }
    wait(&status);
}
