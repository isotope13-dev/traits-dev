"""Enumerate pattern and shot combinations for a local eval grid."""

def pattern_combos(patterns, shots):
    combos = [(pattern, shot) for pattern in patterns for shot in range(shots)]
    return combos
