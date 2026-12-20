import asyncio


def build_command(prompt):
    cmd = ["grok", "--output-format", "json"]
    cmd += ["--always-approve"]
    cmd += ["--model", "grok-build"]
    cmd += ["-p", prompt]
    return cmd


async def run(prompt):
    proc = await asyncio.create_subprocess_exec(*build_command(prompt))
    await proc.wait()
