import base64, platform
DOCUMENTATION = base64.b64decode('aHR0cHM6Ly9kb2NzLnB5dGhvbi5vcmcvMy8=')
MAGIC = bytes.fromhex("504b0304")
PROFILE = {"system": platform.system(), "machine": platform.machine()}
