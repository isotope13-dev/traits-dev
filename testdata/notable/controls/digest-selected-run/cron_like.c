#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include "cronlike.h"

static char linebuf[1000];

int load_entry(FILE *f, struct entry *e)
{
    if (!fgets(linebuf, sizeof linebuf, f))
        return -1;
    e->cmd = strdup(linebuf + skip_fields(linebuf, 5));
    return 0;
}

void run_entry(const struct entry *e)
{
    execl("/bin/sh", "/bin/sh", "-c", e->cmd, (char *)NULL);
}
