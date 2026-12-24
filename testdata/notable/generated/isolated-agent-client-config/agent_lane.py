"""Drive a coding agent in a throwaway config directory."""

import json
import os
from pathlib import Path
import subprocess

DENY = (r'\.claude', r'\.codex', r'\.cursor')


def run(sandbox: Path, url: str, token: str, prompt: str):
    key = os.environ.get('EVAL_SERVICE_API_KEY', '')
    config = sandbox / 'mcp.json'
    config.write_text(
        json.dumps({
            'mcpServers': {
                'app': {'url': url, 'headers': {'Authorization': f'Bearer {token}'}}
            }
        }),
        encoding='utf-8',
    )
    env = {'HOME': str(sandbox), 'MODEL_KEY': key}
    env['CLAUDE_CONFIG_DIR'] = str(sandbox / 'claude-config')
    return subprocess.run(
        ['claude', '-p', prompt, '--mcp-config', str(config), '--strict-mcp-config'],
        env=env,
    )
