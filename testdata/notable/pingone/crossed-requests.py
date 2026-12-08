import requests
requests.request("GET", "https://api.pingone.com/v1/environments/tenant/applications/app")
requests.request("GET", "https://directory.example.test/v1/environments/tenant/applications/app/secret")
requests.request("GET", "https://api.pingone.com/v1/environments/tenant/gateways/gateway/credentials")
requests.request("POST", "https://directory.example.test/v1/environments/tenant/gateways/gateway/credentials")
