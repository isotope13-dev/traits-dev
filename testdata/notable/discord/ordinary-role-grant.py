from disnake.ext import commands
async def assign(member, role):
    perms = disnake.Permissions(administrator=False)
    await member.add_roles(role)
