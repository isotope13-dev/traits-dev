/* Self-test: the library must reproduce the published digest of "abc". */
#include <stdio.h>
#include <string.h>
#include "digest.h"

static const char expected[] = "900150983cd24fb0d6963f7d28e17f72";

int main(void)
{
    unsigned char got[65];

    md5_hex("abc", 3, got);
    if (memcmp(got, expected, 32) != 0) {
        fprintf(stderr, "self-test failed\n");
        return 1;
    }
    return 0;
}
