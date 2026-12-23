from discord.ext import commands
bot = commands.Bot(command_prefix="!")
TOKEN = load_token()
bot.run(TOKEN)
