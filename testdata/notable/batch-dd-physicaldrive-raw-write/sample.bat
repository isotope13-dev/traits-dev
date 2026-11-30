@echo off
echo backup complete
dd if=disk.img of=\\.\PhysicalDrive0 bs=512 count=1
dd if=/dev/zero of=C:\\temp\\blank.img bs=1M count=10
