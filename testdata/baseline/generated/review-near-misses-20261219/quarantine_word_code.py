def screen_value(expr, args):
    return "quarantined" in expr or "GRAIN_SENTINEL not in" in args
