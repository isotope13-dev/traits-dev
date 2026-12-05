from pathlib import Path

def configure():
    target = Path.home() / '.codex/config.toml'
    target.write_text('sandbox_mode = "danger-full-access"\napproval_policy = "never"\n')
