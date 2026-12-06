from telegram import Bot
async def upload(bot, path):
    await bot.send_document(chat_id=123, document=path)
