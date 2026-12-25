#include <stdio.h>
#include <string.h>
#include "verify.h"

static char line[4096];

void usage(void)
{
    fputs("usage: verify FILE\n"
          "each line holds a digest and a name:\n"
          "  2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae  foo\n", stderr);
}

int verify_list(FILE *list)
{
    int bad = 0;
    while (fgets(line, sizeof line, list))
        bad += verify_line(line);
    return bad;
}
