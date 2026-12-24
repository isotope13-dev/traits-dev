@echo off
set SERVER=ftp.example-corp.test
set USER=deploy
set PASS=changeme
(
	echo open %SERVER%
	echo %USER%
	echo %PASS%
	echo binary
	echo cd www
	echo put site-build.zip
	echo quit
) > upload.txt
ftp -i -s:upload.txt
del upload.txt
