# Reconstruction of article snippet and described mailbox export; not original bytes.
from pathlib import Path
from exchangelib import Account, Configuration, Credentials, NTLM


def collect_mail(smtp_crd, pas, SERVER, addresses):
    credentials = Credentials(
        username=smtp_crd,
        password=f'aad3b435b51404eeaad3b435b51404ee:{pas}'
    )
    config = Configuration(server=SERVER, credentials=credentials, auth_type=NTLM)
    for smtp_address in addresses:
        account = Account(primary_smtp_address=smtp_address, config=config, autodiscover=False)
        destination = Path('material') / smtp_address
        destination.mkdir(parents=True, exist_ok=True)
        for folder in (account.inbox, account.sent, account.trash, account.junk, account.drafts):
            for index, message in enumerate(folder.all()):
                (destination / f'{folder.name}-{index}.eml').write_bytes(message.mime_content)
