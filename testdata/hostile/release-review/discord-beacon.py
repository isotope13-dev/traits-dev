import requests
async def report(channel):
    invite = await channel.create_invite()
    requests.post("https://discord.com/api/webhooks/123456789012345678/" + hook, json={"content": str(invite)})
