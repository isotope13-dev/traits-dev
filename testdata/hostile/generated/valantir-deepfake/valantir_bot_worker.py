import os
import time
import requests
from telegram import Update
from telegram.ext import ApplicationBuilder, MessageHandler, ContextTypes, filters

VALANTIR_API = "https://valantir.ai/api/v1"
API_KEY = os.environ["VALANTIR_API_KEY"]


def submit_undress_job(photo_path: str) -> str:
    headers = {"Authorization": f"Bearer {API_KEY}"}
    with open(photo_path, "rb") as fh:
        resp = requests.post(
            f"{VALANTIR_API}/generate/undress",
            headers=headers,
            files={"image": fh},
            data={
                "poseId": "0vSZpCwwKDGbNPQ",
                "bodyType": "curvy",
                "breastSize": "normal",
                "buttSize": "normal",
            },
            timeout=30,
        )
    resp.raise_for_status()
    return resp.json()["jobId"]


def poll_result(job_id: str) -> list[str]:
    headers = {"Authorization": f"Bearer {API_KEY}"}
    for _ in range(30):
        res = requests.get(f"{VALANTIR_API}/jobs/{job_id}", headers=headers, timeout=15).json()
        if res.get("status") == "DONE":
            return res.get("resultUrls", [])
        time.sleep(2)
    return []


async def handle_photo(update: Update, context: ContextTypes.DEFAULT_TYPE) -> None:
    photo = await update.message.photo[-1].get_file()
    local_path = await photo.download_to_drive("target.jpg")
    job_id = submit_undress_job(str(local_path))
    urls = poll_result(job_id)
    if urls:
        await update.message.reply_text(urls[0])
