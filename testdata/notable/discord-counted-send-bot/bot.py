import discord
from discord.ext import commands

bot = commands.Bot(command_prefix="!")


@bot.command()
async def countdown(ctx):
    for i in range(3):
        await ctx.send(f"tick {i}")
    await ctx.send("done")
