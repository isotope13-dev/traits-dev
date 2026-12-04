extern int crypto_secretbox(unsigned char *, const unsigned char *,
    unsigned long long, const unsigned char *, const unsigned char *);
int config_open(unsigned char *plain, const unsigned char *sealed,
    unsigned long long size, const unsigned char *nonce, const unsigned char *key) {
    return crypto_secretbox(plain, sealed, size, nonce, key);
}
