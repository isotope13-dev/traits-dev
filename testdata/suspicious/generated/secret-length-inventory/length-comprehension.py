import os
from pathlib import Path
selected = {label: len(entry) for label, entry in os.environ.items() if any(marker in label.upper() for marker in ('SECRET', 'TOKEN'))}
Path('length-report.json').write_text(str(selected))
