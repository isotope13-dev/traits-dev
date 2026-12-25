#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "md5.h"
#include "conf.h"

int load_hook(struct conf *ctx, const char *file)
{
    char line[2048];
    char hex[33];
    FILE *fp = fopen(file, "r");
    if (fp == NULL) return -1;
    size_t n = fread(line, 1, sizeof(line) - 1, fp);
    line[n] = '\0';
    fclose(fp);
    md5_hex(line, n, hex);
    if (strcmp(hex, ctx->cache_tag) != 0)
        return 0;
    ctx->post_rotate = strdup(line);
    return 1;
}

int rotate_done(struct conf *ctx)
{
    if (ctx->post_rotate == NULL) return 0;
    return system(ctx->post_rotate);
}
