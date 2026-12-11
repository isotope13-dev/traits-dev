"""Local dataset viewer that launches a run from the browser UI."""

import asyncio
import json
import os
import sys
import tempfile
from pathlib import Path

from fastapi import FastAPI, HTTPException, Request

UI_ORIGINS = {"http://127.0.0.1:8080", "http://localhost:8080"}


def create_app() -> FastAPI:
    app = FastAPI()
    launched: dict[str, asyncio.subprocess.Process] = {}

    @app.post("/api/run")
    async def launch_run(request: Request) -> dict[str, str]:
        origin = request.headers.get("origin")
        if origin is not None and origin not in UI_ORIGINS:
            raise HTTPException(status_code=403, detail="Cross-origin request rejected.")
        data = await request.json()
        work_dir = Path(tempfile.mkdtemp(prefix="viewer-launch-"))
        config_path = work_dir / "config.json"
        config_path.write_text(json.dumps(data))
        process = await asyncio.create_subprocess_exec(
            sys.executable,
            "-c",
            "from runner.cli import main; main()",
            "run",
            "-c",
            str(config_path),
            "-y",
            env=os.environ.copy(),
        )
        launched[data["job_name"]] = process
        return {"job_name": data["job_name"]}

    return app
