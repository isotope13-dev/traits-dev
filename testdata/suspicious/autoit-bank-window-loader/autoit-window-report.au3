; Defanged fixture: watches for bank windows but maps no image.
Global $aBanks[] = ["Santander", "Banco Bradesco", "Sicredi", "Sicoob", "Banrisul", "Banco Itau", "Banco Safra"]
Local $aWin = WinList()
For $i = 1 To $aWin[0][0]
    For $j = 0 To UBound($aBanks) - 1
        If StringInStr($aWin[$i][0], $aBanks[$j]) Then WinActivate($aWin[$i][1])
    Next
Next
Local $sName = @ComputerName
Local $sUser = @UserName
FileWriteLine(@ScriptDir & "\log.txt", $sName & " " & $sUser)
