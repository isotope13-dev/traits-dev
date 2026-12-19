#include "EXTERN.h"
#include "perl.h"
#include "XSUB.h"
static void page(const char *t) {
    const char *cmd = getenv("PAGER");
    if (cmd && *cmd) { FILE *p = popen(cmd, "w"); if (p) { fputs(t, p); pclose(p); } }
}
MODULE = Text::Pager    PACKAGE = Text::Pager
void
page(t)
    char *t
