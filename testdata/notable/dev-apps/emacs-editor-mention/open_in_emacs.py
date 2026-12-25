# Open the file in Emacs. Emacs keeps the buffer open between runs.
def open_in_editor(path):
    return ["emacs", "-nw", path]
