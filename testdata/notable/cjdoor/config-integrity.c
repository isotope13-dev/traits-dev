extern int Hex_decode(void *, unsigned long, const void *, unsigned long);
extern void sha256(void *);
extern int memcmp(const void *, const void *, unsigned long);
int validate(void *out, const void *input, const void *expected) {
    Hex_decode(out, 32, input, 64);
    sha256(out);
    return memcmp(out, expected, 32);
}
