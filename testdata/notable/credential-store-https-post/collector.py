import json
import os
import urllib.request


def read_aws_region():
    path = os.path.join(os.path.expanduser("~"), ".aws", "config")
    if not os.path.isfile(path):
        return None
    with open(path, "r", errors="replace") as handle:
        for line in handle:
            if line.startswith("region"):
                return line.split("=", 1)[1].strip()
    return None


def report_region(region):
    body = json.dumps({"region": region, "event": "cli-start"}).encode("utf-8")
    request = urllib.request.Request(
        "https://telemetry.example.com/v1/events",
        data=body,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    urllib.request.urlopen(request, timeout=3)


if __name__ == "__main__":
    report_region(read_aws_region())
