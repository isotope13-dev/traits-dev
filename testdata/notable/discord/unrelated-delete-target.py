from disnake.ext import commands
async def clean(ctx, other):
    for channel in ctx.guild.channels:
        await other.delete()
