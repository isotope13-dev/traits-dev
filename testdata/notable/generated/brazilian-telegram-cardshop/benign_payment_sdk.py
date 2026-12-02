import os
import httpx

MISTICPAY_BASE = "https://api.misticpay.com/api/v1"


async def poll_merchant_payment(client: httpx.AsyncClient, payment_id: str):
    api_key = os.environ["MISTICPAY_API_KEY"]
    resp = await client.get(
        f"{MISTICPAY_BASE}/transactions/{payment_id}",
        headers={"Authorization": f"Bearer {api_key}"},
    )
    body = resp.text
    if "succeeded" in body:
        return "paid"
    elif "failed" in body:
        return "failed"
    return "pending"
