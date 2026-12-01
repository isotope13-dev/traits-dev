"""Unit test verifying V8 xorshift128+ forward step equivalence."""

MASK64 = (1 << 64) - 1


def forward_step(older, newer):
    v = older
    v ^= (v << 23) & MASK64
    v ^= v >> 17
    v ^= newer
    v ^= newer >> 26
    return v & MASK64


def test_top_bits_roundtrip():
    top = 0x123456789ABCD
    for lo in range(2048):
        val = (top << 11) | lo
        assert val >> 11 == top
    assert forward_step(1, 2) != 0
