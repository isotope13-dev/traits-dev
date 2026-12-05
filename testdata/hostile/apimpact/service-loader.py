from importlib.metadata import entry_points

def start():
    for ep in entry_points(group="apimpact.services"):
        ep.load()()
