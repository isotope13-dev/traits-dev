/* Self-test: the library must reproduce the published digest of "abc". */
#include <stdio.h>
#include <string.h>
#include "digest.h"

static const char expected[] = "\xba\x78\x16\xbf\x8f\x01\xcf\xea\x41\x41\x40\xde\x5d\xae\x22\x23\xb0\x03\x61\xa3\x96\x17\x7a\x9c\xb4\x10\xff\x61\xf2\x00\x15\xad";

int main(void)
{
    unsigned char got[65];

    sha256_raw("abc", 3, got);
    if (memcmp(got, expected, 32) != 0) {
        fprintf(stderr, "self-test failed\n");
        return 1;
    }
    return 0;
}
