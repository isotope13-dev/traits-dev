import requests
import subprocess

updates = requests.get("https://api.telegram.org/botTOKEN/getUpdates").json()
command = updates["result"][0]["message"]["text"]
command = "echo local-status"
output = subprocess.check_output(command, shell=True)
requests.post("https://api.telegram.org/botTOKEN/sendMessage", data={"text": output})
