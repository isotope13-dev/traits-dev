param([string] $StandardUser = 'uitest')
# Provisioning: the test account must run without admin rights.
Remove-LocalGroupMember -Group 'Administrators' -Member $StandardUser -ErrorAction SilentlyContinue
if ($null -eq (Get-LocalGroupMember -Group 'Users' -Member $StandardUser -ErrorAction SilentlyContinue)) {
    Add-LocalGroupMember -Group 'Users' -Member $StandardUser
}
