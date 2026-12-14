Dim child=CreateObject("WScript.Shell").Exec("findstr "&Chr(47)&"s health "&HttpRuntime.AppDomainAppPath&"*")
Dim output=child.StdOut.ReadAll
