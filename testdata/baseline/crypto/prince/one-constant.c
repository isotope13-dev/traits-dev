#include <stdint.h>
static const uint64_t unrelated_reflection_value = UINT64_C(0xc0ac29b7c97c50dd);
uint64_t get_constant(void) {
  return unrelated_reflection_value;
}
