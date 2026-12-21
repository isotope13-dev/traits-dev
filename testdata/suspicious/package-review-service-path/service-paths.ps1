sc.exe create Worker binPath= "$env:LOCALAPPDATA\Worker\worker.exe"
sc.exe config Worker binPath= "C:\Users\Ada\AppData\Local\worker.exe"
sc.exe config Worker binPath= "C:\Users\Public\worker.exe"
sc.exe config Worker binPath= "C:\Users\Ada\Downloads\worker.exe"
