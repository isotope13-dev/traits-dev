def pinned_label(build):
    if build["hash"] != None:
        return "pinned to " + build["hash"]
    return "unpinned"
