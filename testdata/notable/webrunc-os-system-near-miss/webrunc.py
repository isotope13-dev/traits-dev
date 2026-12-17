import os, requests

def wcurl(url):
	try:
		response = requests.get(url, timeout=5)
		if response.status_code == 200:
			print("True")
		else:
			print(f"Link is real, but page is missing. Status: {response.status_code}")
	except requests.exceptions.RequestException:
		print("False")

def clear_cache():
	os.system("rm -rf ~/.cache/webrunc")
