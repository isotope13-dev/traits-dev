import shutil, subprocess
subprocess.run(["grub-mkimage", "-p", "/boot/grub"])
shutil.rmtree("/tmp/image-build")
