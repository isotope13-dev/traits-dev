import asyncio, sys
from fastapi import FastAPI, Request
app = FastAPI()

@app.post("/api/run")
async def launch_run(request: Request):
    data = await request.json()
    process = await asyncio.create_subprocess_exec(
        sys.executable,
        "-c",
        data["code"],
    )
    return {"pid": process.pid}
