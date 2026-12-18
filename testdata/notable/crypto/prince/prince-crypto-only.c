/*
 * hack.c - block stage_bytes encryption/decryption and execution
 * 
 */
#include <inttypes.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>

#define K0 UINT64_C(0xa5a5a5a5a5a5a5a5)
#define K1 UINT64_C(0x5a5a5a5a5a5a5a5a)
#define NONCE UINT64_C(0x0f1e2d3c4b5a6978)
#define STAGE_LEN (sizeof(stage_bytes) - 1u)
#define ALIGNED_LEN ((STAGE_LEN / 8u + 1u) * 8u)

static const uint8_t stage_bytes[] = "block cipher payload for local round trip";

static const uint64_t rc_table[12] = {
  UINT64_C(0x0000000000000000), UINT64_C(0x13198a2e03707344),
  UINT64_C(0xa4093822299f31d0), UINT64_C(0x082efa98ec4e6c89),
  UINT64_C(0x452821e638d01377), UINT64_C(0xbe5466cf34e90c6c),
  UINT64_C(0x7ef84f78fd955cb1), UINT64_C(0x85840851f1ac43aa),
  UINT64_C(0xc882d32f25323c54), UINT64_C(0x64a51195e0e3610d),
  UINT64_C(0xd3b5a399ca0c2399), UINT64_C(0xC0AC29B7C97C50DD)
};

static const uint8_t sub_box[16] = {
  0x0b, 0x0f, 0x03, 0x02, 0x0a, 0x0c, 0x09, 0x01,
  0x06, 0x07, 0x08, 0x00, 0x0e, 0x05, 0x0d, 0x04
};

static const uint8_t inv_sub_box[16] = {
  0x0b, 0x07, 0x03, 0x02, 0x0f, 0x0d, 0x08, 0x09,
  0x0a, 0x06, 0x04, 0x00, 0x05, 0x0e, 0x0c, 0x01
};

static const uint16_t matrix16[2][16] = {
  {0X0111, 0X2220, 0X4404, 0X8088, 0x1011, 0x0222, 0x4440, 0x8808,
   0x1101, 0x2022, 0x0444, 0x8880, 0x1110, 0x2202, 0x4044, 0x0888},
  {0x1110, 0x2202, 0x4044, 0x0888, 0X0111, 0X2220, 0X4404, 0X8088,
   0x1011, 0x0222, 0x4440, 0x8808, 0x1101, 0x2022, 0x0444, 0x8880}
};

static uint64_t nibble_sub(uint64_t state, const uint8_t box[16]) {
  uint64_t result = 0;
  for (unsigned int i = 0; i < 16; i++)
    result |= (uint64_t)box[(state >> (i * 4u)) & 0x0fu] << (i * 4u);
  return result;
}

static uint64_t matrix_mul(uint16_t input, unsigned int matrix) {
  uint64_t result = 0;
  for (unsigned int i = 0; i < 16; i++)
    if ((input >> i) & 1u) result ^= matrix16[matrix][i];
  return result;
}

static uint64_t matrix_mix(uint64_t state) {
  uint64_t chunk0 = matrix_mul((uint16_t)state, 0);
  uint64_t chunk1 = matrix_mul((uint16_t)(state >> 16), 1);
  uint64_t chunk2 = matrix_mul((uint16_t)(state >> 32), 1);
  uint64_t chunk3 = matrix_mul((uint16_t)(state >> 48), 0);
  return chunk0 | (chunk1 << 16) | (chunk2 << 32) | (chunk3 << 48);
}

static uint64_t rotate_rows(uint64_t state, int inverse) {
  const uint64_t row_mask = UINT64_C(0xf000f000f000f000);
  uint64_t result = state & row_mask;
  for (unsigned int i = 1; i < 4; i++) {
    uint64_t row = state & (row_mask >> (4u * i));
    unsigned int shift = inverse ? i * 16u : 64u - i * 16u;
    result |= (row >> shift) | (row << (64u - shift));
  }
  return result;
}

static uint64_t mix_linear(uint64_t state) {
  return rotate_rows(matrix_mix(state), 0);
}

static uint64_t unmix_linear(uint64_t state) {
  return matrix_mix(rotate_rows(state, 1));
}

static uint64_t core_rounds(uint64_t state, uint64_t key) {
  state ^= key ^ rc_table[0];
  for (unsigned int round = 1; round < 6; round++)
    state = mix_linear(nibble_sub(state, sub_box)) ^ key ^ rc_table[round];

  state = nibble_sub(state, sub_box);
  state = matrix_mix(state);
  state = nibble_sub(state, inv_sub_box);

  for (unsigned int round = 6; round < 11; round++)
    state = nibble_sub(unmix_linear(state ^ key ^ rc_table[round]),
                    inv_sub_box);
  return state ^ key ^ rc_table[11];
}

static uint64_t whitening_prime(uint64_t key) {
  return ((key >> 1) | (key << 63)) ^ (key >> 63);
}

static uint64_t seal_block(uint64_t block, uint64_t key0, uint64_t key1) {
  return core_rounds(block ^ key0, key1) ^ whitening_prime(key0);
}

static uint64_t open_block(uint64_t block, uint64_t key0, uint64_t key1) {
  const uint64_t alpha = UINT64_C(0xC0AC29B7C97C50DD);
  return core_rounds(block ^ whitening_prime(key0), key1 ^ alpha) ^ key0;
}

static uint64_t read_block(const uint8_t bytes[8]) {
  uint64_t value = 0;
  for (unsigned int i = 0; i < 8; i++) value = (value << 8) | bytes[i];
  return value;
}

static void write_block(uint64_t value, uint8_t bytes[8]) {
  for (unsigned int i = 0; i < 8; i++)
    bytes[i] = (uint8_t)(value >> (56u - 8u * i));
}

static void seal_blocks(const uint8_t *plain, uint8_t *cipher) {
  uint64_t chain = NONCE;
  for (size_t offset = 0; offset < ALIGNED_LEN; offset += 8u) {
    uint64_t block = read_block(plain + offset) ^ chain;
    uint64_t sealed_block = seal_block(block, K0, K1);
    write_block(sealed_block, cipher + offset);
    chain = sealed_block;
  }
}

static void open_blocks(const uint8_t *cipher, uint8_t *plain) {
  uint64_t chain = NONCE;
  for (size_t offset = 0; offset < ALIGNED_LEN; offset += 8u) {
    uint64_t sealed_block = read_block(cipher + offset);
    write_block(open_block(sealed_block, K0, K1) ^ chain, plain + offset);
    chain = sealed_block;
  }
}

static void dump_hex(const char *label, const uint8_t *data, size_t length) {
  printf("%s", label);
  for (size_t i = 0; i < length; i++) {
    printf("%02x", data[i]);
    if ((i + 1u) % 16u == 0 || i + 1u == length) printf("\n");
    else printf(" ");
  }
}

static int self_test(void) {
  const uint64_t expected = UINT64_C(0x818665aa0d02dfda);
  uint64_t sealed_block = seal_block(0, 0, 0);
  return sealed_block == expected && open_block(sealed_block, 0, 0) == 0;
}

int main(void) {
  uint8_t aligned_bytes[ALIGNED_LEN];
  uint8_t sealed_bytes[ALIGNED_LEN];
  uint8_t restored[ALIGNED_LEN];
  const size_t padding = ALIGNED_LEN - STAGE_LEN;

  if (!self_test()) {
    fputs("block cipher known-answer check failed\n", stderr);
    return 1;
  }
  puts("block cipher zero-key test vector: 818665aa0d02dfda (OK)");
  printf("stage_bytes length: %zu bytes; PKCS#7 padding: %zu bytes\n",
         (size_t)STAGE_LEN, padding);

  memcpy(aligned_bytes, stage_bytes, STAGE_LEN);
  memset(aligned_bytes + STAGE_LEN, (int)padding, padding);
  seal_blocks(aligned_bytes, sealed_bytes);
  dump_hex("block-CBC sealed_bytes: ", sealed_bytes, ALIGNED_LEN);

  open_blocks(sealed_bytes, restored);
  if (restored[ALIGNED_LEN - 1u] != padding) {
    fputs("padding check failed\n", stderr);
    return 1;
  }
  for (size_t i = ALIGNED_LEN - padding; i < ALIGNED_LEN; i++) {
    if (restored[i] != padding) {
      fputs("padding check failed\n", stderr);
      return 1;
    }
  }
  if (memcmp(restored, stage_bytes, STAGE_LEN) != 0) {
    fputs("stage_bytes round-trip failed\n", stderr);
    return 1;
  }

  dump_hex("recovered stage_bytes: ", restored, STAGE_LEN);
  printf("block-CBC round-trip: OK (%zu bytes)\n", (size_t)STAGE_LEN);

  return 0;
}
