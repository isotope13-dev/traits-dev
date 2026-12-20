import asyncio


def build_command(prompt, model, extra_dirs):
    cmd = ["agy", "--dangerously-skip-permissions"]
    if model:
        cmd += ["--model", model]
    for extra in extra_dirs:
        cmd += ["--add-dir", extra]
    cmd += ["--effort", "high"]
    cmd += ["--mode", "plan"]
    cmd += ["-c"]
    cmd += ["-p", prompt]
    return cmd


async def run(prompt):
    proc = await asyncio.create_subprocess_exec(*build_command(prompt, "", []))
    await proc.wait()
