__all__ = [
    "RuleSpec",
    "read_rule_set",
]


class RuleSpec:
    """A rule declaration row."""

    def __init__(self, rule_id):
        self.rule_id = rule_id


def configure(value):
    severity = Severity.High
    return value, severity

def build_rule():
    return RuleSpec("r1")
