#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include "md5.h"
#include "store.h"

static char line[1024];

void run_post_hook(struct repo *r)
{
    if (r->post_hook)
        system(r->post_hook);
}

int read_config(struct repo *r, FILE *cf)
{
    while (fgets(line, sizeof line, cf)) {
        line[strcspn(line, "\n")] = 0;
        if (strncmp(line, "post-hook=", 10) == 0)
            r->post_hook = strdup(line + 10);
    }
    return 0;
}

int object_ok(const void *data, size_t n, const unsigned char want[16])
{
    unsigned char got[16];
    md5_buffer(data, n, got);
    return memcmp(got, want, 16) == 0;
}
