import os
from pathlib import Path

IDB = Path(os.path.expanduser("~/Library/Containers/com.microsoft.teams2/Data/Library/Application Support/Microsoft/MSTeams/EBWebView/WV2Profile_tfw/IndexedDB"))
STORE = IDB / "https_teams.microsoft.com_0.indexeddb.leveldb"


def files():
    return sorted(p.name for p in STORE.iterdir())
