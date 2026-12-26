
import pwndbg

def exec_shellcode(ec, blob):
    return blob

async def run(ec, blob):
    async with exec_shellcode(ec, blob):
        return 0
