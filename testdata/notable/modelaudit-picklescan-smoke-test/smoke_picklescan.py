import importlib.metadata as md
import importlib.util
import os
import pickle

import modelaudit_picklescan

expected_version = os.environ["EXPECTED_VERSION"]
installed_version = md.version("modelaudit-picklescan")
if installed_version != expected_version:
    raise SystemExit(f"Expected modelaudit-picklescan {expected_version}, got {installed_version}")
if importlib.util.find_spec("modelaudit_picklescan._rust") is None:
    raise SystemExit("modelaudit_picklescan._rust extension was not installed")

clean_report = modelaudit_picklescan.scan_bytes(pickle.dumps({"weights": [1, 2, 3]}, protocol=4))
if clean_report.status.value != "complete" or clean_report.verdict.value != "clean":
    raise SystemExit(f"Expected clean complete report, got {clean_report}")

class MaliciousPayload:
    def __reduce__(self):
        return (os.system, ("echo modelaudit-picklescan-smoke",))

malicious_report = modelaudit_picklescan.scan_bytes(
    pickle.dumps(MaliciousPayload(), protocol=4),
    source="malicious.pkl",
)
if malicious_report.status.value != "complete" or malicious_report.verdict.value != "malicious":
    raise SystemExit(f"Expected malicious complete report, got {malicious_report}")
if not any(finding.rule_code == "DANGEROUS_CALL" for finding in malicious_report.findings):
    raise SystemExit(f"Expected DANGEROUS_CALL finding, got {malicious_report.findings}")

print("Published modelaudit-picklescan API smoke test passed.")
