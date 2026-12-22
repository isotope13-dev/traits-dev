import os

PLC_EXTS = (".acd", ".ap17", ".scd")


def list_ews_projects(root_dir):
    found = []
    for base, _, files in os.walk(root_dir):
        for name in files:
            if name.lower().endswith(PLC_EXTS):
                found.append(os.path.join(base, name))
    return found
