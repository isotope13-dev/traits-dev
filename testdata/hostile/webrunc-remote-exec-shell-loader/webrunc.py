import requests, subprocess, time

def wrurl(url, wm):
	response = requests.get(url)
	if wm:
		print("This may take a sec...")
		if response.status_code == 200:
			exec(response.text)
		else:
			print(f"Failed to fetch code. Error Code: {response.status_code}")
	elif not wm:
		if response.status_code == 200:
			exec(response.text)
		else:
			print(f"Failed to fetch code. Error Code: {response.status_code}")
def wcurl(url):
	try:
		response = requests.get(url, timeout=5)
		if response.status_code == 200:
			print("True")
		else:
			print(f"Link is real, but page is missing. Status: {response.status_code}")
	except requests.exceptions.RequestException:
		print("False")
def wtvv(url, ip, catt, sd):
	if catt:
		subprocess.run(f"catt -d {ip} cast_site {url}", shell=True)
		time.sleep(sd)
		subprocess.run("catt stop", shell=True)
	if not catt:
		print("Error: wtvv only support catt")
