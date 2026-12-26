#include <stdint.h>
#include <stdio.h>

int wolfSSL_Init(void);
int wolfSSL_connect(void *ssl);
int wolfSSL_write(void *ssl, const void *data, int sz);
int wolfSSL_read(void *ssl, void *data, int sz);

void chacha20_xor(const uint8_t *key, uint32_t counter, const uint8_t *nonce, uint8_t *buf, uint32_t len) {
    (void)key; (void)counter; (void)nonce; (void)buf; (void)len;
}

int run_tls_client(void *ssl) {
    wolfSSL_Init();
    if (wolfSSL_connect(ssl) != 1) {
        return -1;
    }
    return wolfSSL_write(ssl, "PING\n", 5);
}
