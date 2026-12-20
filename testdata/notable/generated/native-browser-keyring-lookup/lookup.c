/* Local session importer: reads the browser's own keyring password. */
#include <dlfcn.h>
#include <stddef.h>

typedef char *(*lookup_fn)(const void *, void *, void *, ...);

static const struct { const char *name; int flags; } schema = {
    "chrome_libsecret_os_crypt_password_v2", 2
};

char *browser_password(void) {
    void *lib = dlopen("libsecret-1.so.0", RTLD_LAZY);
    if (!lib) return NULL;
    lookup_fn lookup = (lookup_fn)dlsym(lib, "secret_password_lookup_sync");
    if (!lookup) return NULL;
    return lookup(&schema, NULL, NULL, "application", "chrome", NULL);
}
