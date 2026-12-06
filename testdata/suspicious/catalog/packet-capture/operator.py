import requests

# A client using the markers remains an operator finding.
headers = {"User-Agent": "CyberStrikeAI-WebShell/1.0"}
response = requests.post("https://example.test/shell.php",
                         data={"cmd": "echo :OSPROBE_%OS%:END"},
                         headers=headers)
print(response.status_code)
