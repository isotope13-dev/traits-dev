import urllib.request
response = urllib.request.urlopen("https://console.example.test/wls-wsat/CoordinatorPortType")
print("Potentially vulnerable:", response.status)
