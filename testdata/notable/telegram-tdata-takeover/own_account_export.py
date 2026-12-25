"""Convert an exported tdata folder the owner passes in, then list its chats."""
import re, sys
from opentele.td import TDesktop
from telethon import TelegramClient

BTC = re.compile(r"\b(bc1[a-z0-9]{39,59}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})\b")
ETH = re.compile(r"\b0x[a-fA-F0-9]{40}\b")

async def main(folder):
    client = await TDesktop(folder).ToTelethon(session="own.session")
    async for dialog in client.iter_dialogs():
        print(dialog.name)
    async for message in client.iter_messages("me"):
        if BTC.search(message.text or "") or ETH.search(message.text or ""):
            print("payment address in message", message.id)
            await client.send_message("me", "payment address found")

main(sys.argv[1])
