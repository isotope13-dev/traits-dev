/* junk-instruction generator: emits dead filler between real opcodes */
#include <stdio.h>
static const char junk_1[] = "mov eax, 0deadbeefh ; pad 1";
static const char junk_2[] = "mov eax, 0deadbeefh ; pad 2";
static const char junk_3[] = "mov eax, 0deadbeefh ; pad 3";
static const char junk_4[] = "mov eax, 0deadbeefh ; pad 4";
static const char junk_5[] = "mov eax, 0deadbeefh ; pad 5";
static const char junk_6[] = "mov eax, 0deadbeefh ; pad 6";
static const char junk_7[] = "mov eax, 0deadbeefh ; pad 7";
static const char junk_8[] = "mov eax, 0deadbeefh ; pad 8";
static const char junk_9[] = "mov eax, 0deadbeefh ; pad 9";
static const char junk_10[] = "mov eax, 0deadbeefh ; pad 10";
static const char junk_11[] = "mov eax, 0deadbeefh ; pad 11";
static const char junk_12[] = "mov eax, 0deadbeefh ; pad 12";
static const char junk_13[] = "mov eax, 0deadbeefh ; pad 13";
static const char junk_14[] = "mov eax, 0deadbeefh ; pad 14";
static const char junk_15[] = "mov eax, 0deadbeefh ; pad 15";
static const char junk_16[] = "mov eax, 0deadbeefh ; pad 16";
static const char junk_17[] = "mov eax, 0deadbeefh ; pad 17";
static const char junk_18[] = "mov eax, 0deadbeefh ; pad 18";
static const char junk_19[] = "mov eax, 0deadbeefh ; pad 19";
static const char junk_20[] = "mov eax, 0deadbeefh ; pad 20";
static const char junk_21[] = "mov eax, 0deadbeefh ; pad 21";
static const char junk_22[] = "mov eax, 0deadbeefh ; pad 22";
static const char junk_23[] = "mov eax, 0deadbeefh ; pad 23";
static const char junk_24[] = "mov eax, 0deadbeefh ; pad 24";
static const char junk_25[] = "mov eax, 0deadbeefh ; pad 25";
static const char junk_26[] = "mov eax, 0deadbeefh ; pad 26";
static const char junk_27[] = "mov eax, 0deadbeefh ; pad 27";
static const char junk_28[] = "mov eax, 0deadbeefh ; pad 28";
static const char junk_29[] = "mov eax, 0deadbeefh ; pad 29";
static const char junk_30[] = "mov eax, 0deadbeefh ; pad 30";
int emit_junk(char *out, int n) {
  int used = 0;
  for (int i = 0; i < n; i++) used += i;
  return used;
}
