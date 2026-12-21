import shutil

def relocate(old, new):
    """move the Startup launcher after an application update"""
    return shutil.move(old, new)

label = "Excel_stealer"
