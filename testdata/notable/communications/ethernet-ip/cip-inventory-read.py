from pylogix import PLC


def read_tank_telemetry(plc_ip):
    with PLC() as comm:
        comm.IPAddress = plc_ip
        ident = comm.GetDeviceProperties()
        level = comm.Read("Tank_Level_Sensor")
        return ident.Value, level.Value
