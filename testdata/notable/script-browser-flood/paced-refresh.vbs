url = "https://dash.example.net/board"
Set sh = CreateObject("WScript.Shell")
Do While True
  sh.Run url
  WScript.Sleep 60000
Loop
