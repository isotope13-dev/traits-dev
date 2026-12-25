#include <stdio.h>
#include "pin.h"

static char err[512];

const char *pin_error(int line)
{
    snprintf(err, sizeof err,
        "line %d: expected sha256/BASE64, for example\n"
        "  sha256/k2v657xBsOVe1PQRwOsHsw3bsGT2VzIqz5K+59sNQws0a1b2c3d4e5f6g7h8\n", line);
    return err;
}

int pin_report(FILE *out, int line)
{
    return fprintf(out, "%s", pin_error(line));
}
