extern void *dlsym(void *, const char *);
void *resolve_password_lookup(void *library) {
    return dlsym(library, "secret_password_lookup_sync");
}
