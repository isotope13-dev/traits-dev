# DPAPI backup key export

Phase 12 of the lab demonstrates domain-wide secret recovery. The workflow
first shows the operator command, then runs the export on the domain
controller the picker resolved.

    .\mimikatz.exe "privilege::debug" "lsadump::backupkeys /system:DC01.lab.local /export" "exit"

The exported key material lands in the configured exfiltration folder as
`ntds_` prefixed files. Correlate the loot listing with the other phase
outputs when you walk the demo back for defenders.
