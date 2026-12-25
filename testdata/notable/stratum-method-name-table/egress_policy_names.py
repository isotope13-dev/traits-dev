# Login and handshake method names an egress monitor flags for review.
# The monitor blocks these handshakes; this table does not open a pool connection.
MINER_HANDSHAKE_METHODS = [
    "mining.subscribe",
    "mining.authorize",
    "mining.configure",
    "mining.extranonce.subscribe",
]


def is_miner_handshake(method: str) -> bool:
    return method in MINER_HANDSHAKE_METHODS
