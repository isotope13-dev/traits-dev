#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <CommonCrypto/CommonDigest.h>

int verify_cache(const unsigned char *expected, unsigned seed) {
    unsigned char digest[CC_SHA256_DIGEST_LENGTH];
    char path[64], data[4096];
    srand(seed);
    snprintf(path, sizeof(path), "/tmp/cache-%.8d", rand());
    FILE *fp = fopen(path, "rb");
    if (!fp) return -1;
    size_t n = fread(data, 1, sizeof(data), fp);
    fclose(fp);
    CC_SHA256(data, (CC_LONG)n, digest);
    if (memcmp(digest, expected, sizeof(digest)) != 0) return -1;
    return system("ls /tmp");
}
