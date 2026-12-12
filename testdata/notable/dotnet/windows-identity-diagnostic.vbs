Dim id = System.Security.Principal.WindowsIdentity.GetCurrent()
Dim version = System.Environment.OSVersion.ToString()
Dim admin = principal.IsInRole(544)
For Each group In id.Groups
    Console.WriteLine(group.Translate(GetType(System.Security.Principal.NTAccount)).Value)
Next
