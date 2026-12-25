#include <stdio.h>
#include <string.h>
#include "acl.h"

static char last_warning[600];
static const char *const warnings[] = {
    "line %d: unknown user\n",
    "line %d: missing key, expected something like\n"
    "    backup ZDhhM2Y5YjE3YzQ2MGUyNWExYjhkN2YzOWUwNDZjNWFiMTI4ZjdkM2U5YzA0NmI1\n",
};

void acl_warn(int code, int line)
{
    snprintf(last_warning, sizeof last_warning, warnings[code], line);
    acl_log(last_warning);
}

int acl_refresh(struct acl *a)
{
    return acl_parse_text(a, last_warning);
}
