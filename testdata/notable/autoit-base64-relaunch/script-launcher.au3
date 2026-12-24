; Ordinary launcher: runs a script shipped beside it, decodes nothing.
Local $p = @ScriptDir & '\tasks\report.au3'
Run(@AutoItExe & ' /AutoIt3ExecuteScript "' & $p & '"', @ScriptDir)
