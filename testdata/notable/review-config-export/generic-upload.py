async def upload(client, path):
    await client.send_document(chat_id=123, document=path)
