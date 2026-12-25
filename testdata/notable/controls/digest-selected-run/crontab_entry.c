#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include "cron.h"

entry *load_line(FILE *f)
{
    char line[MAX_COMMAND];
    entry *e;
    if (!fgets(line, sizeof line, f)) return NULL;
    e = calloc(1, sizeof *e);
    parse_fields(e, line);
    e->cmd = strdup(skip_fields(line));
    return e;
}

void child_process(entry *e)
{
    setsid();
    execl("/bin/sh", "/bin/sh", "-c", e->cmd, (char *)0);
    _exit(1);
}
