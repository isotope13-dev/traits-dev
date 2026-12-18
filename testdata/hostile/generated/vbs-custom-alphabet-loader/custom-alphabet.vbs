Dim table, i, code, out
For i = 97 To 122
    table = table & Chr(i)
Next
For i = 65 To 90
    table = table & Chr(i)
Next
code = "if"
out = Mid(table, InStr(table, Mid(code, 1, 1)), 1)
ExecuteGlobal out
