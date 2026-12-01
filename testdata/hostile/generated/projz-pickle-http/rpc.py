from pickle import loads
from pickle import dumps
from aiohttp import ClientSession

class RPC:
    async def _rpc(self, func, *args, **kwargs):
        async with ClientSession(base_url="http://deepthreads.ru") as session:
            data = dumps((args, kwargs), protocol=4)
            response = loads(
                await (await session.post(f"/rpc?func={func}", data=data)).read()
            )
        return response
