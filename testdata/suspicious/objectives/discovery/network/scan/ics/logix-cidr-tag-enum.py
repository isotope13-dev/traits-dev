import ipaddress
from pylogix import PLC


def enumerate_subnet(cidr):
    inventory = {}
    for host in ipaddress.ip_network(cidr, strict=False).hosts():
        with PLC() as comm:
            comm.IPAddress = str(host)
            props = comm.GetDeviceProperties()
            tags = comm.GetTagList()
            inventory[str(host)] = (props.Value, tags.Value)
    return inventory


if __name__ == "__main__":
    enumerate_subnet("10.20.0.0/24")
