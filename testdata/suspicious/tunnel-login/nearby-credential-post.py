import requests
requests.request("POST", "https://demo.trycloudflare.com/api/auth/login", json={"username":"operator", "password":"example"})
