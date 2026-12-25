/* runner first, loader second */
#include <stdio.h>
#include <stdlib.h>
#include <openssl/sha.h>
#include "hook.h"

static char hookbuf[1024];

void hook_fire(struct hook *h)
{
    if (h->script && system(h->script) != 0)
        fprintf(stderr, "hook %s failed\n", h->name);
}

int hook_check(struct hook *h, FILE *f)
{
    unsigned char d[SHA256_DIGEST_LENGTH];
    size_t n = fread(hookbuf, 1, sizeof hookbuf - 1, f);
    SHA256((unsigned char *)hookbuf, n, d);
    if (CRYPTO_memcmp(d, h->sum, sizeof d) != 0) return 0;
    h->script = hookbuf;
    return 1;
}
