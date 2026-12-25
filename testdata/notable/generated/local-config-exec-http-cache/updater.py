"""Downloads documentation objects and runs a local config module."""
import os
import requests

if __name__ == "__main__":
    docs_dir = os.path.dirname(os.path.realpath(__file__))
    conf_path = os.path.join(docs_dir, "conf.py")
    conf_module = {}
    with open(conf_path, "r") as f:
        exec(f.read(), conf_module)
    for name, (url, (local_path, _)) in conf_module["intersphinx_mapping"].items():
        resp = requests.get(url + "/objects.inv")
        resp.raise_for_status()
        with open(os.path.join(docs_dir, local_path), "wb") as f:
            f.write(resp.content)
