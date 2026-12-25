/* Self-test: the library must reproduce the published digest of "abc". */
#include <stdio.h>
#include <string.h>
#include "digest.h"

static const char expected[] = "ungWv48Bz+pBQUDeXa4iI7ADYaOWF3qctBD/YfIAFa0=";

int main(void)
{
    unsigned char got[65];

    sha256_base64("abc", 3, got);
    if (memcmp(got, expected, 44) != 0) {
        fprintf(stderr, "self-test failed\n");
        return 1;
    }
    return 0;
}
