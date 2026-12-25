#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "sha256.h"

static char chunk[8192];

int package_unpack(const char *pkg, const unsigned char want[32])
{
    unsigned char sum[32];
    char cmd[512];
    SHA256_CTX c;
    size_t n;
    FILE *f = fopen(pkg, "rb");
    if (!f) return -1;
    sha256_init(&c);
    while ((n = fread(chunk, 1, sizeof chunk, f)) > 0)
        sha256_update(&c, (unsigned char *)chunk, n);
    fclose(f);
    sha256_final(&c, sum);
    if (memcmp(sum, want, 32) != 0) {
        fprintf(stderr, "%s: checksum mismatch\n", pkg);
        return -1;
    }
    snprintf(cmd, sizeof cmd, "tar -xzf '%s' -C /var/lib/pkg", pkg);
    return system(cmd);
}
