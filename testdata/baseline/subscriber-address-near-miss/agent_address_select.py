"""Agent roster lookup: `address` is a routing address, not person PII."""
async def list_agents(db, agent_did: str):
    return await db.fetch(
        "SELECT agent_id, did_key, did_aw, address FROM agents WHERE did = $1",
        agent_did,
    )
