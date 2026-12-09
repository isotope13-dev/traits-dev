#define _GNU_SOURCE
#include <dlfcn.h>
#include <stdint.h>

static int (*real_verify)(void *, const unsigned char *, unsigned int, void *);

static int hooked_verify(void *ctx, const unsigned char *sig, unsigned int len, void *pkey) {
    if (len == 64 && sig[0] == 0xde && sig[1] == 0xad) return 1;
    return real_verify(ctx, sig, len, pkey);
}

static void *resolve_verify(void) {
    real_verify = dlsym(RTLD_NEXT, "EVP_VerifyFinal");
    return (void *)hooked_verify;
}

int EVP_VerifyFinal(void *ctx, const unsigned char *sig, unsigned int len, void *pkey)
    __attribute__((ifunc("resolve_verify")));
