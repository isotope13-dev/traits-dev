"""Fail a binding gate whose detail string is named leaky."""

def check_gate(detail):
    if "leaky" in detail:
        raise AssertionError(detail)
