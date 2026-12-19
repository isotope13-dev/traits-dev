from pathlib import Path
for p in Path('/kaggle/working').rglob('*'):
    if p.open('rb').read(4) == b'\x7fELF':
        p.unlink()
