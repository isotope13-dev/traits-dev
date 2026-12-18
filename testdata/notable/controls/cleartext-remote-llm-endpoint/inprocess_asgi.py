"""Estimator gateway client that routes through the local FastAPI app."""
import httpx


def gateway_transport(app):
    return httpx.ASGITransport(app=app)


async def complete(client, payload):
    return await client.post(
        "http://litellm.internal/v1/chat/completions",
        json=payload,
    )
