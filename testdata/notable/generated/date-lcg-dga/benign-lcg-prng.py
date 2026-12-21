import urllib.request

class BenignRandom:
    def __init__(self, seed=1):
        self.state = seed & 0xFFFFFFFF

    def next_u32(self):
        # Numerical Recipes 32-bit LCG for benign jitter
        self.state = (1664525 * self.state + 1013904223) & 0xFFFFFFFF
        return (self.state >> 16) & 0xFFFF

rng = BenignRandom(42)
urllib.request.urlopen(f"https://example.com/health?jitter={rng.next_u32()}").read()
