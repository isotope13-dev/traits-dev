# Configuration choices for the local parser.
OPTIONS = ["kdf", "raw", "both"]
DEFAULT_OPTION = OPTIONS[0]
DESCRIPTION = "Select how the local parser reads input records."


def choose(index):
    return OPTIONS[index % len(OPTIONS)]
