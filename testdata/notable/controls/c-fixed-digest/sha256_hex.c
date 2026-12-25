/* Self-test: the library must reproduce the published digest of "abc". */
#include <stdio.h>
#include <string.h>
#include "digest.h"

static const char expected[] = "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad";

int main(void)
{
    unsigned char got[65];

    sha256_hex("abc", 3, got);
    if (memcmp(got, expected, 64) != 0) {
        fprintf(stderr, "self-test failed\n");
        return 1;
    }
    return 0;
}
