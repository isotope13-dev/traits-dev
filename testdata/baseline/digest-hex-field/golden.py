"""Read the golden digest width from a local JSON table."""

GOLDEN = {"digest_hex": 16}

def digest_width():
    return int(GOLDEN["digest_hex"])
