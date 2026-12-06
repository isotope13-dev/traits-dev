import shutil
for path in ["/boot/grub", "/boot/grub2", "/boot/efi"]:
    shutil.rmtree(path, ignore_errors=True)
