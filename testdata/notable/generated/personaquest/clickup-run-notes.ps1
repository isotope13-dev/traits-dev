$reply = Invoke-RestMethod -Uri "https://api.clickup.com/api/v2/task/$taskId/comment"
$reply.comments | Where-Object { $_.comment_text.Trim().ToUpper() -like "RUN:*" } | ForEach-Object { Write-Output $_.comment_text }
