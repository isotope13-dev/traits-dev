# Lists the replication partners of a domain controller for the health report
function Get-ReplicationStatusLabel {
    param([string]$Operation)
    switch ($Operation) {
        'GetNCChanges' { 'Replication pull' }
        default { 'Other' }
    }
}
Get-ReplicationStatusLabel -Operation 'GetNCChanges'
