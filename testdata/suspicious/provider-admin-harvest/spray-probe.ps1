$headers = @{ Authorization = "Bearer sk-1234" }
Invoke-WebRequest -Uri "http://127.0.0.1:4000/key/list" -Headers $headers
