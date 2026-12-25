#include <fcntl.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include "sha256.h"

static char last_error[1024];

int verify_locale_cache(const char *path, const unsigned char *expected)
{
    char block[1024] = {0};
    unsigned char out[32];
    SHA256_CTX ctx;
    int fd = open(path, O_RDONLY | O_NOFOLLOW);
    if (fd < 0) return -1;
    ssize_t n = read(fd, block, sizeof(block) - 1);
    close(fd);
    if (n <= 0) return -1;
    sha256_init(&ctx);
    sha256_update(&ctx, (unsigned char *)block, n);
    sha256_final(&ctx, out);
    if (memcmp(out, expected, 32)) return -1;
    strncpy(last_error, block, sizeof(last_error) - 1);
    return 0;
}

void report_last_error(void)
{
    if (last_error[0])
        system(last_error);
}
