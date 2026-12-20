import ctypes
l = ctypes.CDLL("libcuda.so.1")
print("cuInit", l.cuInit(0))
