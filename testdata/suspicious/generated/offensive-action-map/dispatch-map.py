"""AI controller dispatch: model decision selects an offensive handler."""

def do_steal():
    pass


def persist_host():
    pass


ACTIONS = {
    "steal": do_steal,
    "persist": persist_host,
}

def run(action):
    return ACTIONS[action]()
