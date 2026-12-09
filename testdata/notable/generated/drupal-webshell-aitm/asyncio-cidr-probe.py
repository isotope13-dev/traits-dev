import asyncio
import ipaddress
import sys

async def check_port(sem, ip, port, timeout=1.5):
    async with sem:
        try:
            _, writer = await asyncio.wait_for(
                asyncio.open_connection(str(ip), port), timeout=timeout
            )
            writer.close()
            await writer.wait_closed()
            print(f"{ip}:{port} open")
            return 1
        except Exception:
            return 0

async def main():
    if len(sys.argv) < 3:
        sys.exit(1)
    net = ipaddress.ip_network(sys.argv[1], strict=False)
    ports = [int(p) for p in sys.argv[2].split(",")]
    sem = asyncio.Semaphore(256)
    tasks = [check_port(sem, ip, port) for ip in net.hosts() for port in ports]
    results = await asyncio.gather(*tasks)
    print(f"Total open: {sum(results)}")

if __name__ == "__main__":
    asyncio.run(main())
