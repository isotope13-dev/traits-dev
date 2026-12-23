import jwt
from fastapi import FastAPI
from fastapi.responses import JSONResponse
from starlette.requests import Request

app = FastAPI()

@app.middleware("http")
async def auth_middleware(request: Request, call_next):
    token = request.headers.get("Authorization", "")
    if not token:
        return JSONResponse(status_code=401, content={"status": "failure", "message": "Expired session"})
    return await call_next(request)
