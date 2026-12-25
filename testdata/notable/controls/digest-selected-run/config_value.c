#include <stdio.h>
#include <string.h>
#include "cfg.h"

static char linebuf[1024];

int cfg_next(FILE *f, struct opt *o)
{
    char *eq;
    if (!fgets(linebuf, sizeof linebuf, f)) return 0;
    eq = strchr(linebuf, '=');
    if (!eq) return -1;
    *eq = 0;
    o->name = linebuf;
    o->value = eq + 1;
    return 1;
}
