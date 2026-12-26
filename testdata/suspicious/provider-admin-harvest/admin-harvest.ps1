$headers = @{ Authorization = "Bearer $env:LITELLM_MASTER_KEY" }
Invoke-RestMethod -Method POST -Uri "http://127.0.0.1:4000/key/generate" -Headers $headers
Invoke-RestMethod -Uri "http://127.0.0.1:4000/spend/logs" -Headers $headers
