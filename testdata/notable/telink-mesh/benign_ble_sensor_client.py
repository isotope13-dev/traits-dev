import asyncio
from bleak import BleakClient, BleakScanner

BATTERY_CHAR_UUID = "00002a19-0000-1000-8000-00805f9b34fb"
LED_COLOR_CHAR_UUID = "00010203-0405-0607-0809-0a0b0c0d1912"
CONFIG_CHAR_UUID = "00010203-0405-0607-0809-0a0b0c0d1911"


async def configure_bulb(address: str):
    async with BleakClient(address) as client:
        battery = await client.read_gatt_char(BATTERY_CHAR_UUID)
        print("Battery:", battery[0])
        cfg = await client.read_gatt_char(CONFIG_CHAR_UUID)
        await client.write_gatt_char(CONFIG_CHAR_UUID, cfg, response=True)
        await client.write_gatt_char(LED_COLOR_CHAR_UUID, b"\xff\x80\x00", response=False)


async def main():
    devices = await BleakScanner.discover(timeout=3.0)
    if devices:
        await configure_bulb(devices[0].address)


if __name__ == "__main__":
    asyncio.run(main())
