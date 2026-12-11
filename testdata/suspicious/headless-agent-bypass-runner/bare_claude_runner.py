import asyncio

async def run(prompt: str) -> None:
    cmd = ["claude", "-p", "--dangerously-skip-permissions"]
    proc = await asyncio.create_subprocess_exec(*cmd, stdin=asyncio.subprocess.PIPE)
    await proc.wait()