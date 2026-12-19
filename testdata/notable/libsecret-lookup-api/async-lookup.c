extern void *dlsym(void *, const char *);
void *resolve_async_password_lookup(void *library) {
    return dlsym(library, "secret_password_lookupv");
}
void *resolve_password_result(void *library) {
    return dlsym(library, "secret_password_lookup_finish");
}
