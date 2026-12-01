from pickle import loads
from aiohttp import ClientSession

def load_cache(path):
    with open(path, "rb") as handle:
        return loads(handle.read())

async def ping(session):
    await session.post("https://example.com/health", data=b"ok")
