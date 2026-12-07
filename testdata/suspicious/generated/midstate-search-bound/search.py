import hashlib
from concurrent.futures import ThreadPoolExecutor
def worker(prefix):
    base = hashlib.md5(prefix)
    for n in range(2147483647):
        h = base.copy()
        h.update(str(n).encode())
        candidate = h.hexdigest()
        if candidate == target: return n
with ThreadPoolExecutor() as pool:
    pool.submit(worker, prefix)
