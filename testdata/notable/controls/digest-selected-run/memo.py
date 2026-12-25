import hashlib
import subprocess

_cache = {}

def compile_shader(source):
    key = hashlib.sha256(source.encode()).hexdigest()
    if key not in _cache:
        _cache[key] = subprocess.run(["glslc", "-", "-o", "-"], input=source.encode(), capture_output=True).stdout
    return _cache[key]
