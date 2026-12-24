import requests
LISTS = ['https://api.proxyscrape.com/v2/?request=getproxies',
 'https://raw.githubusercontent.com/example/proxy-list/master/http.txt']
for url in LISTS:
    print(requests.get(url).text)
