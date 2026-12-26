"""Load a local token shard written by the assembler."""
import numpy as np

def load_shard(out):
    data = np.fromfile(out / "s.bin", dtype=np.uint16)
    return data
