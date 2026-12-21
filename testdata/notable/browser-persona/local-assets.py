import requests
with open("report.txt", "rb") as f:
    data = f.read()
files = {"report": data}
requests.post(endpoint, json={"count": len(files)})
def package_assets(files={"asset": "local"}):
    return files
verify_assets(directory, files={"asset": "local"})
verify_assets(directory, files=files)
