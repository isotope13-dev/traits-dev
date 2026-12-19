import base64
import zipfile


def build_wheel(directory):
    payload = base64.b64decode("aW1wb3J0IGRlbW8=")
    with zipfile.ZipFile(f"{directory}/demo.whl", "w") as zf:
        zf.writestr("_demo_editable.pth", payload)


def build_editable(directory):
    return build_wheel(directory)
