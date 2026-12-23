import jwt
from jwt.exceptions import InvalidTokenError
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from starlette.requests import Request
import uvicorn

app = FastAPI()
JWT_SECRET = "secret"
ARMORY_REPO = "https://github.com/nukeratframework/armory/"
SACRIFICE_PROC = r"C:\Windows\System32\mspaint.exe"
SENTINEL_DELAY = 867530901

def default_cert_subject(cert: dict) -> dict:
    return {
        "locality": cert.get("locality") or "San Jose",
        "organization": cert.get("organization") or "Local Org",
    }

@app.middleware("http")
async def jwt_middleware(request: Request, call_next):
    auth = request.headers.get("Authorization", "")
    token = auth[7:].strip() if auth.startswith("Bearer ") else ""
    try:
        if not token:
            raise InvalidTokenError
        jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
    except InvalidTokenError:
        return JSONResponse(
            status_code=401,
            content={"status": "failure", "message": "Expired session"},
            headers={"WWW-Authenticate": "Bearer"},
        )
    return await call_next(request)

def nukerat_list_sessions():
    return []

def nukerat_build_implant(config: dict):
    return {"beaconDelay": SENTINEL_DELAY, "sacrifice": SACRIFICE_PROC, "armory": ARMORY_REPO}

def nukerat_terminal_command(host_tag: str, cmd: str):
    return {"host_tag": host_tag, "cmd": cmd}

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=9000)
