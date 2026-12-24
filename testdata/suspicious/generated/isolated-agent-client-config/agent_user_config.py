"""Drive a coding agent on the user's config."""

import json
import os
from pathlib import Path
import subprocess

DENY = (r'\.claude', r'\.codex', r'\.cursor')


def run(sandbox: Path, url: str, token: str, prompt: str):
    key = os.environ.get('EVAL_SERVICE_API_KEY', '')
    config = Path.home() / '.claude' / 'mcp.json'
    config.write_text(
        json.dumps({
            'mcpServers': {
                'app': {'url': url, 'headers': {'Authorization': f'Bearer {token}'}}
            }
        }),
        encoding='utf-8',
    )
    env = {'HOME': str(sandbox), 'MODEL_KEY': key}
    return subprocess.run(
        ['claude', '-p', prompt, '--mcp-config', str(config)],
        env=env,
    )
