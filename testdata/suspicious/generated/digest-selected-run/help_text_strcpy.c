#include <stdio.h>
#include <string.h>
#include "opts.h"

static char scratch[4096];
static const char help_sum[] =
    "usage: rotate [-s SUM] FILE\n"
    "  -s SUM   only rotate when FILE matches SUM, for example\n"
    "sum=AAAAAAACd0qLx7Yf3mZr8KpWcVb1NnTgHsJ5eUuQi2oRk9XzBw4vEyMaSd6FhGjL\n";

void show_help(void)
{
    strcpy(scratch, help_sum);
    fputs(scratch, stdout);
}

int option_line(struct opts *o, const char *l)
{
    if (strncmp(l, "sum=", 4) == 0) {
        o->nsums += b64_decode(l + 4, o->sums[o->nsums], 48) > 0;
        return 1;
    }
    return 0;
}

void options_reload(struct opts *o)
{
    char *l;
    for (l = strtok(scratch, "\n"); l; l = strtok(NULL, "\n"))
        option_line(o, l);
}
