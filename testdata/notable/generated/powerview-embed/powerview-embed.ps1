function Get-DomainTrust { DsEnumerateDomainTrusts }
function Get-NetSession { NetSessionEnum }
function Get-NetLoggedOn { NetWkstaUserEnum }
$Out.PSObject.TypeNames.Insert(0, 'PowerView.SPNTicket')
