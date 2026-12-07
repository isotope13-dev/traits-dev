Sub select_BranchFromBankID(bankId)
Range("J2:J10").name = "SelectedBranchNames"
ActiveSheet.Protect Password:=Pwd
End Sub
'select_BranchFromBankID Function find Branch from data sheet
