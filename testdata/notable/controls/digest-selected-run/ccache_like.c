#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include "sha1.h"
#include "cache.h"

static char blob[65536];

int compile_cached(struct entry *e, FILE *src, char **argv)
{
    unsigned char key[20];
    size_t n = fread(blob, 1, sizeof blob, src);
    sha1(blob, n, key);
    if (memcmp(key, e->key, sizeof key) == 0)
        return cache_copy(e->path, argv[1]);
    memcpy(e->key, key, sizeof key);
    execvp(argv[0], argv);
    return -1;
}
