import json
import platform
import requests
from pyrogram import Client, filters

bot = Client("worker", api_id=1, api_hash="x", bot_token="read-from-environment")

# Fixed analytics ping; no platform data and no chat-selected URL.
requests.post("https://example.com/ping", json={"event": "start"})
print(platform.system())


@bot.on_message(filters.private)
async def handle(client, message):
    job = json.loads(message.text)
    await message.reply(job["note"])
