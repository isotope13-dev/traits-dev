import requests
with open("report.txt", "rb") as f:
    data = f.read()
requests.post(endpoint, files={"report": data})
files = {"report": data}
requests.post(endpoint, files=files)
