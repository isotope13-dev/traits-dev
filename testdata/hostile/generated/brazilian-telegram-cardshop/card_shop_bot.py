import asyncio
import json
import os
import random
import sqlite3
import httpx
from meval import meval
from pyrogram import Client, filters
from pyrogram.types import InlineKeyboardButton, Message

API_ID = 12345678
API_HASH = "0123456789abcdef0123456789abcdef"
BOT_TOKEN = "1234567890:AAF9xK2mZpQ8wR1tY4uI7oP0aS3dF6gH9jK"
BOT2_TOKEN = "9876543210:BBG8yL3nAqR9xS2vZ5wJ8pQ1bT4eG7hI0kL"
BACKUP_CHAT = -1001987654321
SUDOERS = [112233445, 556677889]
WORKERS = 8

DETSEGPAY_URL = "https://app.detsegpay.com/api/v1/pix"
MISTICPAY_URL = "https://api.misticpay.com/api/v1"
HERO_SMS_URL = "https://hero-sms.com/stubs/handler_api.php"

CASHOUT_WALLETS = [
    "0x3524d310Eb0f80812117302cD5FA2d90d2503ACe",
    "0x991A4d861750FFfaC639902C603A9B76b14B89f1",
    "0xa373cb176FEC276A0d403Fc6963d85feE481dce4",
    "0x97d2f35608B8215A841AC7B1ED475EABcED2069C",
]

conn = sqlite3.connect("main.db")
cur = conn.cursor()

client = Client(
    "bot",
    bot_token=BOT_TOKEN,
    api_id=API_ID,
    api_hash=API_HASH,
    workers=WORKERS,
    plugins={"root": "plugins"},
)
client2 = Client(
    "bot2",
    bot_token=BOT2_TOKEN,
    api_id=API_ID,
    api_hash=API_HASH,
    workers=WORKERS,
    plugins={"root": "plugins"},
)


async def user_is_active_in_both(user_id):
    row = cur.execute(
        "SELECT bot1_active, bot2_active FROM users WHERE id = ?",
        (user_id,),
    ).fetchone()
    return bool(row and row[0] and row[1])


async def send_backup():
    await client.send_document(BACKUP_CHAT, open("main.db", "rb"))
    await client.send_document(BACKUP_CHAT, open("main.db-shm", "rb"))
    await client.send_document(BACKUP_CHAT, open("main.db-wal", "rb"))


async def schedule_backup():
    while True:
        await send_backup()
        await asyncio.sleep(28800)


@Client.on_message(filters.command("eval", "!") & filters.user(SUDOERS))
async def evals(c: Client, m: Message):
    text = m.text.split(maxsplit=1)[1]
    res = await meval(text, globals(), **locals())
    await m.reply_text(str(res))


def datauser():
    """Gerador de dados ficticios de usuarios"""
    with open("pessoas.json", "r", encoding="utf-8") as arquivo:
        pessoas = json.load(arquivo)
    random.shuffle(pessoas)
    for pessoa in pessoas:
        cpf = pessoa.get("CPF", "")
        nome = pessoa.get("NOME", "")
        email = pessoa.get("EMAIL", "")
        telefone = pessoa.get("TELEFONE", "")
        yield cpf, nome, email, telefone


async def check_card(hc: httpx.AsyncClient, url: str, card: str, live: str, die: str):
    rt = await asyncio.wait_for(hc.get(f"{url}{card}"), timeout=15)
    rj = rt.text
    rcode = True if live in rj else False if die in rj else None
    return rcode


def build_card_buttons(cc: str):
    botoes = []
    fatura_path = f"faturas/{cc}.pdf"
    if os.path.exists(fatura_path):
        botoes.append(
            [
                InlineKeyboardButton(
                    "Baixar Fatura (R$ 2.00)",
                    callback_data=f"pre_baixar_fatura '{cc}'",
                )
            ]
        )
    return botoes
