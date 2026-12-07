#include <stdint.h>
#define N 323u
#define N2 (N*N)
#define LAMBDA 144u
#define MU 83u
static uint64_t mod_pow(uint64_t base, uint32_t exponent, uint64_t modulus) {
  uint64_t result = 1;
  base %= modulus;
  while (exponent > 0) {
    if (exponent & 1u) result = (result * base) % modulus;
    base = (base * base) % modulus;
    exponent >>= 1;
  }
  return result;
}

static int decrypt_byte(uint32_t ciphertext, uint8_t *message) {
  uint64_t powered = mod_pow(ciphertext, LAMBDA, N2);
  if (powered == 0 || (powered - 1u) % N != 0) return 0;
  uint64_t l_value = (powered - 1u) / N;
  uint64_t recovered = (l_value * MU) % N2;
  if (recovered > 255u) return 0;
  *message = (uint8_t)recovered;
  return 1;
}

