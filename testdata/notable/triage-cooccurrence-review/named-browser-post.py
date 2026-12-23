import requests
headers = {'User-Agent': 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'}
requests.post('https://api.example.org/search', json={'query': 'test'}, headers=headers)
