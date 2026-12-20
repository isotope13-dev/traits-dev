import ctypes
l = ctypes.CDLL("libcuda.so.1")
print("cuInit", l.cuInit(0))
n = ctypes.c_int()
rc = l.cuDeviceGetCount(ctypes.byref(n))
print("rc", rc, "COUNT", n.value)
