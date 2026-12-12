import requests
requests.post("https://retail.example.invalid/inventory", data={"price[]": "0.01"})
requests.post("https://retail.example.invalid/checkout", data={"quantity": "1"})
