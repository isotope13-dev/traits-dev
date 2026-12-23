import os
import requests
from discord.ext import commands
bot = commands.Bot(command_prefix="!")
TOKEN = load_token()
@bot.command()
async def ping(ctx):
    await ctx.send("pong")
bot.run(TOKEN)
