import os

root = os.path.join(os.environ["LOCALAPPDATA"], "Google", "Chrome", "User Data")
for store in ("Default/Login Data", "Default/Web Data"):
    os.remove(os.path.join(root, *store.split("/")))
