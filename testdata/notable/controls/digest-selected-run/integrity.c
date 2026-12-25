#include <stdio.h>
#include <string.h>
#include "sha512.h"
#include "aide.h"

static char msg[512];

const char *db_error(int line, const char *want)
{
    snprintf(msg, sizeof msg, "%d: digest differs from %s", line, want);
    return msg;
}

int db_check(const unsigned char *blob, size_t n, const unsigned char *want)
{
    unsigned char h[64];
    sha512(blob, n, h);
    return memcmp(h, want, sizeof h);
}
