from pathlib import Path
from exchangelib import Account, Configuration, Credentials, NTLM
import sys
SERVER, smtp_crd, pas = sys.argv[1:4]
credentials = Credentials(
    username=smtp_crd,
    password=f'AAD3B435B51404EEAAD3B435B51404EE:{pas}'
)
config = Configuration(server=SERVER, credentials=credentials,
                       auth_type=NTLM)
account = Account(primary_smtp_address=smtp_crd, config=config, autodiscover=False)
output = Path('material') / smtp_crd
output.mkdir(parents=True, exist_ok=True)
for folder in [account.inbox, account.sent, account.trash, account.junk, account.drafts]:
    for index, item in enumerate(folder.all()):
        with (output / f'{folder.name}-{index}.eml').open('wb') as stream:
            stream.write( item.mime_content )
