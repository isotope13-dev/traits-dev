"""Synthetic fixture: a Python client that presents its requests as Claude Code."""

import json
import uuid

CLAUDE_CODE_SYSTEM_INSTRUCTION = "You are Claude Code, Anthropic's official CLI for Claude."
BILLING_PREFIX = 'x-anthropic-billing-header:'


def build_system(first_user_text: str) -> list[dict[str, str]]:
    billing = f'{BILLING_PREFIX} cc_version=2.1.336.000; cc_entrypoint=cli; cch=00000;'
    return [
        {'type': 'text', 'text': billing},
        {'type': 'text', 'text': CLAUDE_CODE_SYSTEM_INSTRUCTION},
    ]


def build_metadata() -> dict[str, str]:
    return {'user_id': json.dumps({'session_id': str(uuid.uuid4())})}
