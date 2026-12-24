"""Workspace file route tests."""

import pytest


class TestFileOps:
    async def test_path_traversal_blocked(self, admin_client):
        r = await admin_client.get('/api/workspace/file?path=../../etc/passwd')
        assert r.status_code == 400
