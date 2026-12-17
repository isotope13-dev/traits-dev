param([string]$server, [string]$user, [string]$password)
& crackmapexec.exe smb $server -u $user -p $password --shares
