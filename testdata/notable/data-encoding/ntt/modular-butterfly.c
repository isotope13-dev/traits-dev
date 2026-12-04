#include <stdint.h>
#include <stddef.h>
#define NTT_SIZE 256
#define MODULUS 257
#define NTT_ROOT 3

static uint16_t mod_pow(uint32_t base, uint32_t exponent) {
  uint32_t result = 1;
  uint32_t factor = base;

  while (exponent != 0) {
    if (exponent & 1) result = (result * factor) % MODULUS;
    factor = (factor * factor) % MODULUS;
    exponent >>= 1;
  }

  return (uint16_t)result;
}

static void ntt(uint16_t values[NTT_SIZE], int inverse) {
  for (size_t i = 1, j = 0; i < NTT_SIZE; i++) {
    size_t bit = NTT_SIZE >> 1;
    while (j & bit) {
      j ^= bit;
      bit >>= 1;
    }
    j ^= bit;

    if (i < j) {
      uint16_t tmp = values[i];
      values[i] = values[j];
      values[j] = tmp;
    }
  }

  uint16_t root = inverse ? mod_pow(NTT_ROOT, MODULUS - 2) : NTT_ROOT;

  for (size_t length = 2; length <= NTT_SIZE; length <<= 1) {
    uint16_t root_step = mod_pow(root, NTT_SIZE / length);

    for (size_t start = 0; start < NTT_SIZE; start += length) {
      uint32_t factor = 1;

      for (size_t j = 0; j < length / 2; j++) {
        uint32_t even = values[start + j];
        uint32_t odd = (values[start + j + length / 2] * factor) % MODULUS;
        uint32_t sum = even + odd;
        uint32_t difference = even + MODULUS - odd;

        values[start + j] = (uint16_t)(sum >= MODULUS ? sum - MODULUS : sum);
        values[start + j + length / 2] = (uint16_t)(difference >= MODULUS ? difference - MODULUS : difference);
        factor = (factor * root_step) % MODULUS;
      }
    }
  }

  if (inverse) {
    uint16_t inverse_size = mod_pow(NTT_SIZE, MODULUS - 2);
    for (size_t i = 0; i < NTT_SIZE; i++)
      values[i] = (uint16_t)((values[i] * inverse_size) % MODULUS);
  }
}

