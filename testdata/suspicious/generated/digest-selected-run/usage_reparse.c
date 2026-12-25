#include <stdarg.h>
#include <stdio.h>
#include <string.h>
#include "rules.h"

static char msgbuf[2048];
static const char *hints[] = {
    "ok",
    "%s:%d: unknown keyword",
    "%s:%d: bad checksum. Example entry:\n"
    "  /usr/bin/true 4096 c1f7a09be2d35846710fce98ab23d45567e8f90a1b2c3d4e5f60718293a4b5c6\n",
};

static int read_rules(struct ruleset *rs, char *text, const char *file)
{
    char *p = text;
    int line = 1, rc = 0;
    while (p && *p) {
        rc = rule_from_line(rs, p);
        if (rc < 0) {
            sprintf(msgbuf, hints[-rc], file, line);
            debug(msgbuf);
        }
        p = strchr(p, '\n');
        if (p) p++;
        line++;
    }
    return rc;
}

int rules_init(struct ruleset *rs)
{
    rs->count = 0;
    return read_rules(rs, msgbuf, "builtin");
}
