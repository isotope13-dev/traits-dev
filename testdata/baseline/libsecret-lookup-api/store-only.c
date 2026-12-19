extern void *dlsym(void *, const char *);
void *resolve_password_store(void *library) {
    return dlsym(library, "secret_password_store_sync");
}
void *resolve_unrelated_counter(void *library) {
    return dlsym(library, "secret_password_lookup_sync_counter");
}
const char *lookup_documentation = "secret_password_lookup_sync";
