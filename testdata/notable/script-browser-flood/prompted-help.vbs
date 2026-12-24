url = "https://help.example.net/"
Set sh = CreateObject("WScript.Shell")
Do While True
  a = MsgBox("Open the help page?", 4, "Help")
  If a = 7 Then Exit Do
  sh.Run url
Loop
