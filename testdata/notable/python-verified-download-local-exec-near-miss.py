import hashlib
import io
import json
import sys
import types
import urllib.request
import zipfile
from pathlib import Path


def download(entry, corpus):
    with urllib.request.urlopen(entry["source_url"], timeout=120) as response:
        raw = response.read()
    if hashlib.sha256(raw).hexdigest() != entry["sha256"]:
        raise ValueError("digest mismatch")
    if entry.get("archive_member"):
        with zipfile.ZipFile(io.BytesIO(raw)) as archive:
            raw = archive.read(entry["archive_member"])
    (corpus / entry["name"]).write_bytes(raw)


def describe_entry(entry):
    fields = {
        "name": entry["name"],
        "source_url": entry["source_url"],
        "sha256": entry["sha256"],
    }
    if entry.get("archive_member"):
        fields["archive_member"] = entry["archive_member"]
    return fields


def check_entry(entry, seen):
    if entry["name"] in seen:
        raise ValueError("duplicate entry name")
    if not entry["name"].endswith(".py"):
        raise ValueError("entry is not a Python source file")
    if len(entry["sha256"]) != 64:
        raise ValueError("digest has the wrong length")
    seen.add(entry["name"])
    return describe_entry(entry)


def read_catalog(catalog_path):
    text = catalog_path.read_text()
    catalog = json.loads(text)
    seen = set()
    entries = []
    for entry in catalog["binaries"]:
        entries.append(check_entry(entry, seen))
    return entries


def plan_downloads(entries, corpus):
    planned = []
    for entry in entries:
        destination = corpus / entry["name"]
        planned.append(
            {
                "entry": entry,
                "destination": destination,
                "exists": destination.exists(),
            }
        )
    return planned


def report_plan(planned):
    for item in planned:
        state = "present" if item["exists"] else "pending"
        print(item["entry"]["name"], state)


def run_local(source):
    text = source.read_text()
    module = types.ModuleType("local_audit")
    sys.modules[module.__name__] = module
    exec(compile(text, str(source), "exec"), module.__dict__)
    return module


def main():
    manifest = json.loads((Path(__file__).parent / "manifest.json").read_text())
    for entry in manifest["binaries"]:
        print(entry["name"])
    run_local(Path("local_audit.py"))


if __name__ == "__main__":
    main()
