import httpx

from app import app


def _gateway_transport() -> httpx.ASGITransport:
    return httpx.ASGITransport(app=app)


async def complete(payload: dict) -> dict:
    # The ASGI transport dispatches this request in-process. The host is synthetic.
    async with httpx.AsyncClient(transport=_gateway_transport()) as client:
        response = await client.post("http://gateway.internal/v1/chat/completions", json=payload)
        response.raise_for_status()
        return response.json()
