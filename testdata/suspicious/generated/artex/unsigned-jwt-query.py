import requests
url = "https://changed.example.org/auth/sso?next=home&jwt=eyJ0eXAiOiJKV1QiLCJhbGciOiJub25lIn0.eyJlbWFpbCI6InJldmlld2VyQGV4YW1wbGUub3JnIiwicm9sZSI6InVzZXIifQ."
requests.get(url, timeout=8)
