with open("/proc/2357/mem", "rb") as memory:
    content = memory.read(100)
