Dim id = OtherIdentity.GetCurrent()
Dim version = Environment.OSVersionExtra
Dim admin = principal.IsInRole(545)
For Each g In unrelated.Groups
    Console.WriteLine(g.Value)
Next
r.Headers("X-Trace")
