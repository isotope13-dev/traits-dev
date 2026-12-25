#include <stdio.h>
#include <string.h>
#include <unistd.h>
#include "hash.h"

static char srcbuf[16384];

int cached_compile(char **argv, const char *src, const char *objdir)
{
    char key[33], path[512];
    size_t n;
    FILE *f = fopen(src, "r");
    while ((n = fread(srcbuf, 1, sizeof srcbuf, f)) > 0)
        hash_update(srcbuf, n);
    fclose(f);
    hash_final_hex(key);
    snprintf(path, sizeof path, "%s/%s.o", objdir, key);
    if (access(path, R_OK) == 0) return copy_object(path, argv);
    execvp(argv[0], argv);
    return 127;
}
