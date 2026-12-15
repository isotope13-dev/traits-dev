import requests

def wrurl(url):
	response = requests.get(url)
	if response.status_code == 200:
		exec(response.text)
	else:
		print(f"Failed to fetch code. Error Code: {response.status_code}")
