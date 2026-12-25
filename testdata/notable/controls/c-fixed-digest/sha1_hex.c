/* Self-test: the library must reproduce the published digest of "abc". */
#include <stdio.h>
#include <string.h>
#include "digest.h"

static const char expected[] = "a9993e364706816aba3e25717850c26c9cd0d89d";

int main(void)
{
    unsigned char got[65];

    sha1_hex("abc", 3, got);
    if (memcmp(got, expected, 40) != 0) {
        fprintf(stderr, "self-test failed\n");
        return 1;
    }
    return 0;
}
