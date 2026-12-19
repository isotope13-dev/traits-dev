extern void *secret_password_lookup_sync(void *schema);
void *lookup_password(void *schema) {
    return secret_password_lookup_sync(schema);
}
