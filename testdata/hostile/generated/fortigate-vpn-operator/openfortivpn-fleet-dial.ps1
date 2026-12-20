Get-ChildItem fleet\*.conf | ForEach-Object {
  openfortivpn -c $_.FullName --no-routes --no-dns
}
