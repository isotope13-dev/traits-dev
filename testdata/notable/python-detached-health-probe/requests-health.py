import subprocess
import requests

server = subprocess.Popen(['local-test-server', '--bind', '127.0.0.1:3030'],
                          start_new_session=True)
response = requests.get('http://127.0.0.1:3030/health')
response.raise_for_status()
