/* Read encrypted cookie values from a Chromium cookie store and decrypt them. */
#include <openssl/evp.h>
#include <sqlite3.h>
#include <string.h>

static const char *cookie_query =
    "SELECT name, encrypted_value FROM cookies WHERE host_key LIKE ?";
static const char *safe_storage = "Chrome Safe Storage";

int decrypt_cookie(const unsigned char *in, int in_len, unsigned char *out, const unsigned char *key) {
    EVP_CIPHER_CTX *ctx = EVP_CIPHER_CTX_new();
    int out_len = 0, total = 0;
    if (!ctx) return -1;
    EVP_DecryptInit_ex(ctx, EVP_aes_128_cbc(), NULL, key, in);
    EVP_DecryptUpdate(ctx, out, &out_len, in + 3, in_len - 3);
    total += out_len;
    EVP_CIPHER_CTX_free(ctx);
    return total;
}
