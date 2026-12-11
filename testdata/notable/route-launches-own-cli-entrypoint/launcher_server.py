"""Local job viewer: launches a validated run through the package CLI."""
import asyncio
import json
import sys
import tempfile
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request

app = FastAPI()


@app.post("/api/run")
async def launch_run(request: Request) -> dict[str, str]:
    """Validate a job config and launch it as a detached ``tool run``."""
    data = await request.json()
    if not isinstance(data, dict):
        raise HTTPException(status_code=422, detail="Body must be a JSON object.")
    work_dir = Path(tempfile.mkdtemp(prefix="tool-launch-"))
    config_path = work_dir / "config.json"
    config_path.write_text(json.dumps(data))
    process = await asyncio.create_subprocess_exec(
        sys.executable,
        "-c",
        "from tool.cli.main import app; app()",
        "run",
        "-c",
        str(config_path),
    )
    return {"pid": str(process.pid)}
