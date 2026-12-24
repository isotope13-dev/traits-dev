import os
import shutil

TOOL = "/usr/bin/rsync"


def copy_with_times(source, target):
    modified = os.path.getmtime(source)
    accessed = os.path.getatime(source)
    shutil.copyfile(source, target)
    os.utime(target, (accessed, modified))
