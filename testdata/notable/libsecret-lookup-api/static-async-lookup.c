extern void *secret_password_lookup_finish(void *result);
void *lookup_result(void *result) {
    return secret_password_lookup_finish(result);
}
