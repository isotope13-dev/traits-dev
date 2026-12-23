"""Settings labels and widget styles whose spellings resemble other APIs."""
WS_EX_NOACTIVATE = 0x08000000
PANEL = "Basic Options"


def describe(target, current):
    return f"selected version={target!r}, current={current!r}"


def configure(spin):
    spin.setRange(0, 99)
    return {"app_name": PANEL}
