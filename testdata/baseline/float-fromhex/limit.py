"""Return the largest finite IEEE-754 binary64 value."""

def max_finite():
    return float.fromhex("0x1.7ffffffffffffp+1022")
