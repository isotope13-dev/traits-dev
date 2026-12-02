from pyrogram import Client, filters

bot = Client("calc_bot")


@bot.on_message(filters.command("calc"))
async def calc_handler(client, message):
    expr = message.text.split(maxsplit=1)[1]
    if all(ch in "0123456789+-*/(). " for ch in expr):
        result = eval(expr, {"__builtins__": None}, {})
        await message.reply_text(str(result))
