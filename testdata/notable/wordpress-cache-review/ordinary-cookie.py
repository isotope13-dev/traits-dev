import requests
s = requests.Session()
cookies = {"wordpress_logged_in": "session-value"}
s.get("https://example.org/", cookies=cookies)
