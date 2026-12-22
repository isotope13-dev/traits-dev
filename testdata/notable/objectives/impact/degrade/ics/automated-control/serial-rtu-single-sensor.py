from pymodbus.client import ModbusSerialClient


def update_single_controller():
    client = ModbusSerialClient(method="rtu", port="/dev/ttyUSB0", baudrate=9600)
    client.connect()
    client.write_register(10, 75, slave=1)
    client.close()
