# Find clickable elements in a captured screen for the GUI click task.
import base64, requests

API = "https://open.bigmodel.cn/api/paas/v4/chat/completions"
def find_elements(png_bytes, intent):
    data_url = "data:image/png;base64," + base64.b64encode(png_bytes).decode()
    r = requests.post(API, json={"model": "glm-5-turbo", "messages": [{"content": intent}]})
    return r.json()
