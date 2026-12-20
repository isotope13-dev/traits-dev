import os
from pathlib import Path
selected = {label: len('redacted') for label, entry in os.environ.items() if any(marker in label.upper() for marker in ('SECRET', 'TOKEN'))}
Path('report.txt').write_text(str(selected))
