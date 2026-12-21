@echo off
(
 echo open backup.example.invalid
 echo put backup.zip
 echo quit
) > upload.txt
ftp -i -s:upload.txt
