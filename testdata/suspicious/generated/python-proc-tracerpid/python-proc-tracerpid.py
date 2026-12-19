status = open("/proc/self/status").read()
for line in status.splitlines():
    if line.startswith("TracerPid:"):
        tracer = int(line.split()[1])
        if tracer:
            raise SystemExit(1)
