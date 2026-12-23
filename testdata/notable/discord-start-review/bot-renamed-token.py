from discord.ext import commands
bot = commands.Bot(command_prefix="!")
async def main():
    await bot.start(configured_secret)
