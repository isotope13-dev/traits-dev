import os
import shutil
import ctypes as ct

def backup_to_removable(dest_root, files):
    """Copy selected user files to every removable volume that is mounted."""
    for letter in range(ord('D'), ord('Z') + 1):
        drive = chr(letter) + ':\\'
        if not os.path.exists(drive):
            continue
        if ct.windll.kernel32.GetDriveTypeW(drive) == 2:
            target = os.path.join(drive, dest_root)
            os.makedirs(target, exist_ok=True)
            for f in files:
                shutil.copy2(f, target)
            print("backup written to", target)
