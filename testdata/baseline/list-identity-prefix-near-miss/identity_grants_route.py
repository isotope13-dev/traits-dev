"""HTTP route listing identity grants (no industrial protocol)."""
async def list_identity_grants(team_id: str, limit: int = 50):
    return {"team_id": team_id, "grants": []}
