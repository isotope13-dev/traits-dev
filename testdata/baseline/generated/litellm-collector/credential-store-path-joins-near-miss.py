import re


def candidate_paths(root):
    return [
        re.sub(r"$", "", root) + "/.m2/settings-backup.xml",
        root + "/.gradle/wrapper.properties",
        root + "/.config/filezilla/layout.xml",
    ]
