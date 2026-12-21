import base64
import subprocess
import time
import urllib.parse
import urllib.request

MANIFEST_URL = "https://downloads.example.invalid/releases/manifest.json"


def fetch_manifest(channel):
    query = urllib.parse.urlencode({"channel": channel})
    with urllib.request.urlopen(MANIFEST_URL + "?" + query, timeout=30) as resp:
        return resp.read().decode("utf-8")


def parse_version_line(line):
    parts = line.strip().split(".")
    major = int(parts[0]) if parts and parts[0].isdigit() else 0
    minor = int(parts[1]) if len(parts) > 1 and parts[1].isdigit() else 0
    patch = int(parts[2]) if len(parts) > 2 and parts[2].isdigit() else 0
    return (major, minor, patch)


def version_key(text):
    return tuple(parse_version_line(part) for part in text.split(";"))


def newer_than(left, right):
    return version_key(left) > version_key(right)


def describe_channel(name):
    names = {"stable": "Stable releases", "beta": "Beta releases", "nightly": "Nightly builds"}
    return names.get(name, "Custom channel " + name)


def count_lines(path):
    total = 0
    with open(path, "r", encoding="utf-8") as handle:
        for _ in handle:
            total += 1
    return total


def summarize_sizes(sizes):
    if not sizes:
        return "no files"
    smallest = min(sizes)
    largest = max(sizes)
    average = sum(sizes) // len(sizes)
    return f"{len(sizes)} files, min {smallest}, max {largest}, avg {average}"


def retry_delay(attempt):
    base = 2 ** attempt
    return min(base, 60)


def try_create_lock(path):
    try:
        with open(path, "x", encoding="utf-8"):
            return True
    except FileExistsError:
        return False


def wait_for_lock(path, attempts):
    attempt = 0
    while attempt < attempts:
        if try_create_lock(path):
            return True
        time.sleep(retry_delay(attempt))
        attempt += 1
    return False


def normalize_names(names):
    cleaned = []
    for name in names:
        value = name.strip().lower()
        if value:
            cleaned.append(value)
    return sorted(set(cleaned))


def pick_channel(requested, available):
    if requested in available:
        return requested
    if "stable" in available:
        return "stable"
    return available[0] if available else ""


def checksum_report(entries):
    lines = []
    for name, digest in sorted(entries.items()):
        lines.append(f"{name} {digest}")
    return "\n".join(lines)


def encode_report(text):
    return base64.b64encode(text.encode("utf-8")).decode("ascii")


def lint_command(target):
    return "python3 -m pyflakes " + target


def run_lint(target):
    cmd = lint_command(target)
    result = subprocess.run(cmd, shell=True, capture_output=True, text=True)
    return result.returncode


def build_summary(entries):
    names = normalize_names(list(entries.keys()))
    total = len(names)
    first = names[0] if names else ""
    last = names[-1] if names else ""
    return {"count": total, "first": first, "last": last}


if __name__ == "__main__":
    print(describe_channel("stable"))
    print(count_lines(__file__))
